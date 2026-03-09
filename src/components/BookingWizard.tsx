import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  Heart, 
  Users, 
  MessageCircle, 
  ArrowLeft, 
  ArrowRight, 
  Check,
  Loader2,
  Clock
} from 'lucide-react';
import { cs } from 'date-fns/locale';
import { format, isBefore, startOfDay } from 'date-fns';
import { z } from 'zod';

// Input validation schema
const bookingFormSchema = z.object({
  name: z.string()
    .trim()
    .min(1, 'Jméno je povinné')
    .max(100, 'Jméno je příliš dlouhé (max 100 znaků)'),
  email: z.string()
    .trim()
    .email('Neplatný formát e-mailu')
    .max(255, 'E-mail je příliš dlouhý'),
  phone: z.string()
    .trim()
    .min(1, 'Telefon je povinný')
    .max(20, 'Telefonní číslo je příliš dlouhé')
    .regex(/^[\d\s+()-]+$/, 'Neplatný formát telefonu'),
  note: z.string()
    .max(1000, 'Poznámka je příliš dlouhá (max 1000 znaků)')
    .optional()
    .transform(val => val || '')
});

interface ServiceType {
  id: string;
  title: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
  bookingTime: string;
}

const services: ServiceType[] = [
  {
    id: 'svatba',
    title: 'Svatba',
    description: 'Kompletní svatební focení',
    duration: 'Celý den',
    icon: <Heart className="w-8 h-8" />,
    bookingTime: 'Celý den'
  },
  {
    id: 'rodinne',
    title: 'Rodinné focení',
    description: 'Portréty a rodinné snímky',
    duration: '1-2 hodiny',
    icon: <Users className="w-8 h-8" />,
    bookingTime: ''
  },
  {
    id: 'konzultace',
    title: 'Konzultace',
    description: 'Nezávazná konzultace',
    duration: '30 minut',
    icon: <MessageCircle className="w-8 h-8" />,
    bookingTime: ''
  }
];

const timeSlots = ['9:00', '11:00', '14:00', '16:00'];

interface BookingWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingWizard = ({ isOpen, onClose }: BookingWizardProps) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [bookedSlots, setBookedSlots] = useState<{ booking_time: string; service_type: string }[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    note: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const { toast } = useToast();

  const checkAvailability = async (date: Date) => {
    setIsLoadingSlots(true);
    try {
      const formattedDate = format(date, 'yyyy-MM-dd');
      const { data, error } = await supabase.rpc('get_booked_slots', {
        check_date: formattedDate
      });
      
      if (error) throw error;
      setBookedSlots(data || []);
    } catch (error) {
      // Only log in development mode
      if (import.meta.env.DEV) {
        console.error('Error checking availability:', error);
      }
      setBookedSlots([]);
    } finally {
      setIsLoadingSlots(false);
    }
  };

  const validateForm = (): boolean => {
    try {
      bookingFormSchema.parse(formData);
      setFormErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            errors[err.path[0] as string] = err.message;
          }
        });
        setFormErrors(errors);
      }
      return false;
    }
  };

  const handleDateSelect = async (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime('');
    if (date) {
      await checkAvailability(date);
    }
  };

  const isDateFullyBooked = (date: Date) => {
    // For weddings, check if any booking exists for that date
    // This would require fetching all dates, which we do on date selection instead
    return false;
  };

  const isTimeSlotBooked = (time: string) => {
    return bookedSlots.some(slot => slot.booking_time === time);
  };

  const hasWeddingOnDate = () => {
    return bookedSlots.some(slot => slot.service_type === 'Svatba');
  };

  const handleSubmit = async () => {
    if (!selectedService || !selectedDate) return;
    
    // Validate form data before submission
    if (!validateForm()) {
      toast({
        title: "Chyba ve formuláři",
        description: "Opravte prosím zvýrazněná pole.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      const bookingTime = selectedService.id === 'svatba' ? 'Celý den' : selectedTime;
      
      // Sanitize and validate data before insertion
      const validatedData = bookingFormSchema.parse(formData);
      
      const { error } = await supabase.from('bookings').insert({
        booking_date: format(selectedDate, 'yyyy-MM-dd'),
        booking_time: bookingTime,
        client_name: validatedData.name.trim(),
        client_email: validatedData.email.trim().toLowerCase(),
        client_phone: validatedData.phone.trim(),
        service_type: selectedService.title,
        note: validatedData.note?.trim() || null
      });

      if (error) throw error;

      toast({
        title: "Rezervace odeslána!",
        description: "Potvrzení vám přijde na e-mail.",
      });

      // Reset form
      setStep(1);
      setSelectedService(null);
      setSelectedDate(undefined);
      setSelectedTime('');
      setFormData({ name: '', email: '', phone: '', note: '' });
      setFormErrors({});
      onClose();
    } catch (error) {
      // Only log detailed errors in development mode
      if (import.meta.env.DEV) {
        console.error('Booking error:', error);
      }
      toast({
        title: "Chyba při rezervaci",
        description: "Zkuste to prosím znovu.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const canProceedToStep2 = selectedService !== null;
  const canProceedToStep3 = selectedDate !== undefined && 
    (selectedService?.id === 'svatba' ? !hasWeddingOnDate() : selectedTime !== '');
  const canSubmit = formData.name && formData.email && formData.phone;

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h3 className="font-heading text-2xl text-foreground mb-2">Vyberte typ focení</h3>
        <p className="text-muted-foreground">Jakou službu byste si přáli rezervovat?</p>
      </div>

      <div className="grid gap-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => setSelectedService(service)}
            className={`p-6 rounded-xl border-2 transition-all text-left ${
              selectedService?.id === service.id
                ? 'border-accent bg-accent/10'
                : 'border-border hover:border-accent/50 bg-card'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${
                selectedService?.id === service.id ? 'bg-accent text-white' : 'bg-muted text-muted-foreground'
              }`}>
                {service.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-heading text-lg text-foreground">{service.title}</h4>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
              <div className="text-sm text-accent font-medium">{service.duration}</div>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h3 className="font-heading text-2xl text-foreground mb-2">Vyberte datum</h3>
        <p className="text-muted-foreground">
          {selectedService?.id === 'svatba' 
            ? 'Vyberte datum svatby' 
            : 'Vyberte datum a čas focení'}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
        <div className="bg-card rounded-xl p-4 border border-border">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            disabled={(date) => isBefore(date, startOfDay(new Date()))}
            locale={cs}
            className="pointer-events-auto"
          />
        </div>

        {selectedDate && selectedService?.id !== 'svatba' && (
          <div className="space-y-4 min-w-[200px]">
            <h4 className="font-heading text-lg text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              Dostupné časy
            </h4>
            
            {isLoadingSlots ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-accent" />
              </div>
            ) : hasWeddingOnDate() ? (
              <p className="text-muted-foreground text-sm py-4">
                Na tento den je naplánována svatba. Vyberte jiný den.
              </p>
            ) : (
              <div className="grid gap-2">
                {timeSlots.map((time) => {
                  const isBooked = isTimeSlotBooked(time);
                  return (
                    <button
                      key={time}
                      onClick={() => !isBooked && setSelectedTime(time)}
                      disabled={isBooked}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedTime === time
                          ? 'border-accent bg-accent text-white'
                          : isBooked
                          ? 'border-border bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                          : 'border-border hover:border-accent/50 bg-card text-foreground'
                      }`}
                    >
                      {time}
                      {isBooked && <span className="ml-2 text-xs">(obsazeno)</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {selectedDate && selectedService?.id === 'svatba' && (
          <div className="space-y-4 min-w-[200px]">
            {isLoadingSlots ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-accent" />
              </div>
            ) : hasWeddingOnDate() || bookedSlots.length > 0 ? (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="text-destructive text-sm">
                  Na tento den je již něco naplánováno. Vyberte prosím jiný termín.
                </p>
              </div>
            ) : (
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <p className="text-accent text-sm flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Tento termín je volný!
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 max-w-md mx-auto"
    >
      <div className="text-center mb-8">
        <h3 className="font-heading text-2xl text-foreground mb-2">Vaše údaje</h3>
        <p className="text-muted-foreground">Vyplňte prosím kontaktní informace</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Jméno a příjmení *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
            }}
            placeholder="Jan Novák"
            maxLength={100}
            className={`bg-card ${formErrors.name ? 'border-destructive' : ''}`}
            aria-invalid={!!formErrors.name}
          />
          {formErrors.name && (
            <p className="text-xs text-destructive">{formErrors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">E-mail *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
            }}
            placeholder="jan@email.cz"
            maxLength={255}
            className={`bg-card ${formErrors.email ? 'border-destructive' : ''}`}
            aria-invalid={!!formErrors.email}
          />
          {formErrors.email && (
            <p className="text-xs text-destructive">{formErrors.email}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Telefon *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => {
              setFormData({ ...formData, phone: e.target.value });
              if (formErrors.phone) setFormErrors({ ...formErrors, phone: '' });
            }}
            placeholder="+420 123 456 789"
            maxLength={20}
            className={`bg-card ${formErrors.phone ? 'border-destructive' : ''}`}
            aria-invalid={!!formErrors.phone}
          />
          {formErrors.phone && (
            <p className="text-xs text-destructive">{formErrors.phone}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="note">Poznámka</Label>
          <Textarea
            id="note"
            value={formData.note}
            onChange={(e) => {
              setFormData({ ...formData, note: e.target.value });
              if (formErrors.note) setFormErrors({ ...formErrors, note: '' });
            }}
            placeholder="Místo svatby, speciální požadavky..."
            maxLength={1000}
            className={`bg-card resize-none ${formErrors.note ? 'border-destructive' : ''}`}
            rows={3}
            aria-invalid={!!formErrors.note}
          />
          {formErrors.note && (
            <p className="text-xs text-destructive">{formErrors.note}</p>
          )}
          <p className="text-xs text-muted-foreground text-right">
            {formData.note.length}/1000
          </p>
        </div>
      </div>

      <div className="bg-muted/50 rounded-lg p-4 space-y-2">
        <h4 className="font-medium text-foreground">Shrnutí rezervace</h4>
        <div className="text-sm text-muted-foreground space-y-1">
          <p><span className="font-medium">Služba:</span> {selectedService?.title}</p>
          <p><span className="font-medium">Datum:</span> {selectedDate && format(selectedDate, 'd. MMMM yyyy', { locale: cs })}</p>
          {selectedService?.id !== 'svatba' && (
            <p><span className="font-medium">Čas:</span> {selectedTime}</p>
          )}
        </div>
      </div>
    </motion.div>
  );

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-background rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl text-foreground">Rezervace termínu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground"
            >
              ✕
            </button>
          </div>
          
          {/* Progress indicator */}
          <div className="flex items-center gap-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  s === step 
                    ? 'bg-accent text-white' 
                    : s < step 
                    ? 'bg-accent/20 text-accent' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {s < step ? <Check className="w-4 h-4" /> : s}
                </div>
                {s < 3 && (
                  <div className={`w-12 h-1 mx-1 rounded ${s < step ? 'bg-accent/40' : 'bg-muted'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <AnimatePresence mode="wait">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => step > 1 ? setStep(step - 1) : onClose()}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {step > 1 ? 'Zpět' : 'Zrušit'}
          </Button>

          {step < 3 ? (
            <Button
              variant="gold"
              onClick={() => setStep(step + 1)}
              disabled={step === 1 ? !canProceedToStep2 : !canProceedToStep3}
              className="gap-2"
            >
              Pokračovat
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              variant="gold"
              onClick={handleSubmit}
              disabled={!canSubmit || isSubmitting}
              className="gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Odesílám...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Rezervovat termín
                </>
              )}
            </Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BookingWizard;
