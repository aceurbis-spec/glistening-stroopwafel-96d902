-- Create bookings table for the booking system
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  booking_date DATE NOT NULL,
  booking_time TEXT NOT NULL,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  service_type TEXT NOT NULL,
  note TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to insert bookings (public booking form)
CREATE POLICY "Anyone can create bookings"
ON public.bookings
FOR INSERT
WITH CHECK (true);

-- Policy: Allow public to read booking_date and booking_time only for availability checks
-- We use a security definer function to limit what data is exposed
CREATE OR REPLACE FUNCTION public.get_booked_slots(check_date DATE)
RETURNS TABLE(booking_time TEXT, service_type TEXT)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT booking_time, service_type
  FROM public.bookings
  WHERE booking_date = check_date
  AND status != 'cancelled';
$$;

-- Policy: Only authenticated users (admin) can read full booking details
CREATE POLICY "Only authenticated users can view bookings"
ON public.bookings
FOR SELECT
TO authenticated
USING (true);

-- Policy: Only authenticated users can update bookings
CREATE POLICY "Only authenticated users can update bookings"
ON public.bookings
FOR UPDATE
TO authenticated
USING (true);

-- Policy: Only authenticated users can delete bookings
CREATE POLICY "Only authenticated users can delete bookings"
ON public.bookings
FOR DELETE
TO authenticated
USING (true);