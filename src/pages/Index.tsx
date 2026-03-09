import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import GallerySection from '@/components/GallerySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import VouchersSection from '@/components/VouchersSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import MusicPlayer from '@/components/MusicPlayer';
import BookingWizard from '@/components/BookingWizard';

const Index = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navigation onOpenBooking={() => setIsBookingOpen(true)} />
      <main>
        {/* 1. Hero - První dojem */}
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        
        {/* 2. Služby - Co nabízím (přehled) */}
        <ServicesSection />
        
        {/* 3. Galerie - Portfolio jako důkaz kvality */}
        <GallerySection />
        
        {/* 4. O mně - Buduje důvěru */}
        <AboutSection />
        
        {/* 5. Ceník - Kompletní ceník s integrovanou kalkulačkou */}
        <PricingSection />
        
        {/* 6. Reference - Sociální důkaz */}
        <TestimonialsSection />
        
        {/* 7. FAQ - Odpovědi na časté dotazy */}
        <FAQSection />
        
        {/* 8. Poukazy - Dárkové možnosti */}
        <VouchersSection />
        
        {/* 9. Kontakt - Finální CTA */}
        <ContactSection onOpenBooking={() => setIsBookingOpen(true)} />
      </main>
      <Footer />
      <MusicPlayer />
      <BookingWizard 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
};

export default Index;
