import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Loader2, LogOut, Check, Trash2, Camera, Eye, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { z } from 'zod';

const ADMIN_EMAIL = 'urbisfotograf@gmail.com';

const loginSchema = z.object({
  email: z.string().email('Neplatný email'),
  password: z.string().min(6, 'Heslo musí mít alespoň 6 znaků'),
});

interface Booking {
  id: string;
  booking_date: string;
  booking_time: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  service_type: string;
  status: string;
  note: string | null;
  created_at: string;
}

const truncateNote = (note: string | null, maxLength: number = 20) => {
  if (!note) return '-';
  if (note.length <= maxLength) return note;
  return note.slice(0, maxLength) + '...';
};

const Admin = () => {
  const { user, loading: authLoading, isAdmin, signIn, signUp, signOut } = useAuth();
  const { toast } = useToast();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);

  // Fetch bookings when user is authenticated and is admin
  useEffect(() => {
    if (user && isAdmin) {
      fetchBookings();
    }
  }, [user, isAdmin]);

  const fetchBookings = async () => {
    setBookingsLoading(true);
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('booking_date', { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast({
        title: 'Chyba',
        description: 'Nepodařilo se načíst rezervace.',
        variant: 'destructive',
      });
    } finally {
      setBookingsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    // Validate input
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      setLoginError(result.error.errors[0].message);
      return;
    }

    setLoginLoading(true);
    
    try {
      if (isSignUp) {
        // Only allow admin email to sign up
        if (email !== ADMIN_EMAIL) {
          setLoginError('Registrace je povolena pouze pro administrátory.');
          setLoginLoading(false);
          return;
        }
        
        const { error } = await signUp(email, password);
        if (error) {
          if (error.message.includes('already registered')) {
            setLoginError('Tento email je již zaregistrován. Zkuste se přihlásit.');
          } else {
            setLoginError(error.message);
          }
        } else {
          toast({
            title: 'Účet vytvořen',
            description: 'Nyní se můžete přihlásit.',
          });
          setIsSignUp(false);
        }
      } else {
        const { error } = await signIn(email, password);
        if (error) {
          if (error.message.includes('Invalid login')) {
            setLoginError('Nesprávný email nebo heslo.');
          } else {
            setLoginError(error.message);
          }
        }
      }
    } catch (error) {
      setLoginError('Došlo k neočekávané chybě.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Stav aktualizován',
        description: `Rezervace byla označena jako "${newStatus === 'confirmed' ? 'Potvrzeno' : newStatus}".`,
      });
      
      fetchBookings();
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        title: 'Chyba',
        description: 'Nepodařilo se aktualizovat stav.',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Opravdu chcete smazat tuto rezervaci?')) return;
    
    try {
      const { error } = await supabase
        .from('bookings')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Smazáno',
        description: 'Rezervace byla úspěšně smazána.',
      });
      
      fetchBookings();
    } catch (error) {
      console.error('Error deleting booking:', error);
      toast({
        title: 'Chyba',
        description: 'Nepodařilo se smazat rezervaci.',
        variant: 'destructive',
      });
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('cs-CZ', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500">Potvrzeno</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Zrušeno</Badge>;
      default:
        return <Badge variant="secondary">Čeká</Badge>;
    }
  };

  const getServiceLabel = (service: string) => {
    switch (service) {
      case 'wedding':
        return 'Svatba';
      case 'family':
        return 'Rodinné focení';
      case 'consultation':
        return 'Konzultace';
      default:
        return service;
    }
  };

  // Show loading state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  // Show login form if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Camera className="w-10 h-10 text-accent" />
            </div>
            <CardTitle className="font-heading text-2xl">
              {isSignUp ? 'Registrace administrátora' : 'Přihlášení do administrace'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="váš@email.cz"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Heslo</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
              
              {loginError && (
                <p className="text-sm text-destructive">{loginError}</p>
              )}
              
              <Button 
                type="submit" 
                className="w-full" 
                variant="gold"
                disabled={loginLoading}
              >
                {loginLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isSignUp ? 'Vytvořit účet' : 'Přihlásit se'}
              </Button>
              
              <p className="text-sm text-center text-muted-foreground">
                {isSignUp ? 'Již máte účet?' : 'Ještě nemáte účet?'}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setLoginError('');
                  }}
                  className="text-accent hover:underline"
                >
                  {isSignUp ? 'Přihlásit se' : 'Zaregistrovat se'}
                </button>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Check if user is admin
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <p className="text-lg mb-4">
              Nemáte oprávnění pro přístup k administraci.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Přihlášeni jako: {user.email}
            </p>
            <Button onClick={signOut} variant="outline">
              <LogOut className="w-4 h-4 mr-2" />
              Odhlásit se
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show admin dashboard
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-6 h-6 text-accent" />
            <span className="font-heading text-xl font-medium">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Zpět na web
              </Button>
            </Link>
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <Button onClick={signOut} variant="outline" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Odhlásit
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="font-heading text-3xl font-semibold">Rezervace</h1>
          <Button onClick={fetchBookings} variant="outline" disabled={bookingsLoading}>
            {bookingsLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Obnovit
          </Button>
        </div>

        {bookingsLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : bookings.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Zatím nejsou žádné rezervace.
            </CardContent>
          </Card>
        ) : (
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Datum</TableHead>
                  <TableHead>Čas</TableHead>
                  <TableHead>Jméno</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead>Služba</TableHead>
                  <TableHead>Poznámka</TableHead>
                  <TableHead>Stav</TableHead>
                  <TableHead className="text-right">Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell>{formatDate(booking.booking_date)}</TableCell>
                    <TableCell>{booking.booking_time}</TableCell>
                    <TableCell className="font-medium">{booking.client_name}</TableCell>
                    <TableCell>{booking.client_email}</TableCell>
                    <TableCell>{booking.client_phone}</TableCell>
                    <TableCell>{getServiceLabel(booking.service_type)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{truncateNote(booking.note)}</span>
                        {booking.note && booking.note.length > 20 && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                                <Eye className="w-3 h-3" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Poznámka klienta</DialogTitle>
                              </DialogHeader>
                              <div className="mt-4">
                                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                                  {booking.note}
                                </p>
                              </div>
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(booking.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {booking.status !== 'confirmed' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleStatusChange(booking.id, 'confirmed')}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(booking.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Admin;
