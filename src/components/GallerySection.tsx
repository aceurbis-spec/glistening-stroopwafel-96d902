import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, X, Pause, Play } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery5 from '@/assets/gallery-5.jpg';
import gallery6 from '@/assets/gallery-6.jpg';
import gallery7 from '@/assets/gallery-7.jpg';
import gallery8 from '@/assets/gallery-8.jpg';
import gallery9 from '@/assets/gallery-9.jpg';
import gallery10 from '@/assets/gallery-10.jpg';
import gallery11 from '@/assets/gallery-11.jpg';
import gallery12 from '@/assets/gallery-12.jpg';
import gallery13 from '@/assets/gallery-13.jpg';
import gallery14 from '@/assets/gallery-14.jpg';
import gallery15 from '@/assets/gallery-15.jpg';
import gallery16 from '@/assets/gallery-16.jpg';
import gallery17 from '@/assets/gallery-17.jpg';
import gallery18 from '@/assets/gallery-18.jpg';
import gallery19 from '@/assets/gallery-19.jpg';
import gallery20 from '@/assets/gallery-20.jpg';
import gallery21 from '@/assets/gallery-21.jpg';
import gallery22 from '@/assets/gallery-22.jpg';
import gallery23 from '@/assets/gallery-23.jpg';
import gallery24 from '@/assets/gallery-24.jpg';
import gallery25 from '@/assets/gallery-25.jpg';
import gallery26 from '@/assets/gallery-26.jpg';
import heroWedding from '@/assets/hero-wedding.jpg';
import ceremony from '@/assets/ceremony.jpg';
import brideEmotion from '@/assets/bride-emotion.jpg';
import rings from '@/assets/rings.jpg';

const galleryImages = [
  { src: gallery14, alt: 'Novomanželé na skále u přehrady' },
  { src: gallery13, alt: 'Prskavky - polibek novomanželů' },
  { src: gallery11, alt: 'Novomanželé jdoucí alejí' },
  { src: gallery10, alt: 'Novomanželé u modrého veteránu' },
  { src: heroWedding, alt: 'Svatební pár u vody' },
  { src: gallery1, alt: 'Svatební dekorace - svíčky' },
  { src: gallery2, alt: 'Detail nevěstiných rukou' },
  { src: gallery9, alt: 'Nalévání šampaňského' },
  { src: gallery3, alt: 'Kostelní obřad' },
  { src: gallery12, alt: 'Snubní prsteny - detail' },
  { src: ceremony, alt: 'Svatební obřad' },
  { src: gallery4, alt: 'Ženichovo sako' },
  { src: gallery5, alt: 'Svatební hosté' },
  { src: brideEmotion, alt: 'Emoce nevěsty' },
  { src: gallery6, alt: 'Nevěsta s družičkami' },
  { src: gallery15, alt: 'Svatební dekorace na autě' },
  { src: gallery7, alt: 'Letecký záběr svatby' },
  { src: gallery8, alt: 'Krájení dortu' },
  { src: gallery16, alt: 'Svatební přípitek' },
  { src: gallery17, alt: 'Nevěsta s družičkami v alejích' },
  { src: gallery18, alt: 'Nevěsta s kyticí' },
  { src: gallery19, alt: 'Polibek u růžové zdi' },
  { src: gallery20, alt: 'Novomanželé v pšeničném poli při západu slunce' },
  { src: gallery21, alt: 'Novomanželé na balíku slámy' },
  { src: gallery22, alt: 'Zábavná fotka na dřevěné lavičce' },
  { src: gallery23, alt: 'Polibek při západu slunce' },
  { src: gallery24, alt: 'Novomanželé na kolejích' },
  { src: gallery25, alt: 'Odpočinek pod stromem' },
  { src: gallery26, alt: 'Objetí v zrcadle' },
  { src: rings, alt: 'Snubní prsteny' },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  
  const autoplayPlugin = Autoplay({ delay: 4000, stopOnInteraction: false });
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center' },
    [autoplayPlugin]
  );

  const [currentSlide, setCurrentSlide] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentSlide(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const toggleAutoplay = useCallback(() => {
    if (isPlaying) {
      autoplayPlugin.stop();
    } else {
      autoplayPlugin.play();
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying, autoplayPlugin]);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') closeLightbox();
  };

  return (
    <section id="galerie" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Svatební Galerie
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Každý příběh je jedinečný. Prohlédněte si ukázky mé práce a nechte se inspirovat autentickými momenty lásky.
          </p>
        </motion.div>

        {/* Slideshow Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative mb-12"
        >
          <div className="overflow-hidden rounded-xl" ref={emblaRef}>
            <div className="flex">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_60%] lg:flex-[0_0_50%] px-2"
                >
                  <div 
                    className="relative aspect-[3/2] overflow-hidden rounded-lg cursor-pointer group"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm text-foreground p-3 rounded-full shadow-lg hover:bg-background transition-colors"
            aria-label="Předchozí"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm text-foreground p-3 rounded-full shadow-lg hover:bg-background transition-colors"
            aria-label="Další"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Autoplay Toggle & Slide Counter */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={toggleAutoplay}
              className="flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm rounded-full shadow-md hover:bg-background transition-colors text-sm text-foreground"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pozastavit</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Přehrát</span>
                </>
              )}
            </button>
            <div className="text-muted-foreground text-sm">
              {currentSlide + 1} / {galleryImages.length}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-4 flex-wrap max-w-md mx-auto">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-primary w-6' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Přejít na snímek ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Lightbox */}
        <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
          <DialogContent 
            className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none overflow-hidden"
            onKeyDown={handleKeyDown}
          >
            {selectedImage !== null && (
              <div className="relative flex items-center justify-center w-full h-[90vh]">
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-50 text-white/80 hover:text-white transition-colors p-2"
                  aria-label="Zavřít"
                >
                  <X className="w-8 h-8" />
                </button>
                
                <button
                  onClick={goToPrevious}
                  className="absolute left-4 z-50 text-white/80 hover:text-white transition-colors p-2 bg-black/30 rounded-full hover:bg-black/50"
                  aria-label="Předchozí"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>

                <img
                  src={galleryImages[selectedImage].src}
                  alt={galleryImages[selectedImage].alt}
                  className="max-w-full max-h-full object-contain"
                />

                <button
                  onClick={goToNext}
                  className="absolute right-4 z-50 text-white/80 hover:text-white transition-colors p-2 bg-black/30 rounded-full hover:bg-black/50"
                  aria-label="Další"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
                  {selectedImage + 1} / {galleryImages.length}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default GallerySection;
