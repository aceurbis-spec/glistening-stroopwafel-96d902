import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

const ContactSection = ({ onOpenBooking }: ContactSectionProps) => {
  return (
    <section id="kontakt" className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} viewport={{
            once: true
          }}>
            <span className="text-gold-light font-medium tracking-widest uppercase text-sm">
              Kontakt
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium mt-3 mb-6">
              Jsem z Třebíče, ale za svatbou
              <br />
              <span className="italic text-gold-light">dojedu kamkoliv.</span>
            </h2>
            <p className="text-lg text-primary-foreground/80 font-body font-light mb-12 max-w-2xl mx-auto">Rád se setkám osobně u kávy, probereme vaše představy a já vám ukážu svou práci. Nebo mi jednoduše napište – ozvu se do 24 hodin.</p>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} viewport={{
            once: true
          }} className="mb-12">
            <div className="relative rounded-2xl overflow-hidden border border-primary-foreground/20 shadow-lg">
              <div className="aspect-video bg-primary-foreground/5 relative">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=15.85%2C49.19%2C15.92%2C49.23&layer=mapnik&marker=49.215%2C15.8817"
                  className="w-full h-full border-0"
                  title="Mapa - Třebíč"
                  loading="lazy"
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary via-primary/90 to-transparent p-6">
                <p className="text-lg md:text-xl font-heading font-medium text-primary-foreground">
                  Působím v <span className="text-gold-light">Třebíči</span>, na <span className="text-gold-light">Vysočině</span> a po celé <span className="text-gold-light">ČR</span>.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.3
          }} viewport={{
            once: true
          }} className="grid sm:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-gold-light" />
              </div>
              <h4 className="font-heading font-semibold mb-1">Adresa</h4>
              <p className="text-primary-foreground/70 text-sm">Třebíč, Vysočina</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-gold-light" />
              </div>
              <h4 className="font-heading font-semibold mb-1">Telefon</h4>
              <a href="tel:+420123456789" className="text-primary-foreground/70 text-sm hover:text-gold-light transition-colors">
                +420 731 620 414  
              </a>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-gold-light" />
              </div>
              <h4 className="font-heading font-semibold mb-1">E-mail</h4>
              <a href="mailto:info@fotograf-trebic.cz" className="text-primary-foreground/70 text-sm hover:text-gold-light transition-colors">
                info@urbisfoto.com
              </a>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.4
          }} viewport={{
            once: true
          }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="xl" className="gap-2" asChild>
              <a href="mailto:info@fotograf-trebic.cz">
                <MessageCircle className="w-5 h-5" />
                Nezávazná konzultace
              </a>
            </Button>
            <Button 
              variant="heroOutline" 
              size="xl" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary gap-2"
              onClick={onOpenBooking}
            >
              <Calendar className="w-5 h-5" />
              Objednat termín
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
