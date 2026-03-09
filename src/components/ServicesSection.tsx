import { motion } from 'framer-motion';
import { Heart, Users, Wand2, Briefcase, Plane, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import sparklers from '@/assets/sparklers.jpg';
import photoRestoration from '@/assets/photo-restoration.jpg';
import drone360View from '@/assets/drone-360-view.png';
import familyPhoto from '@/assets/family-photo.jpg';
import businessPhoto from '@/assets/business-photo.jpg';

const services = [
  {
    icon: Heart,
    title: 'Svatby',
    description: 'Zachycení vašeho velkého dne s citem pro detail a emoce.',
    image: sparklers,
    link: '#wedding-pricing',
    externalLink: null as string | null,
    externalLinkLabel: null as string | null,
  },
  {
    icon: Users,
    title: 'Rodina & Páry',
    description: 'Uvolněné focení v přírodě. Žádné křečovité pózy, jen vy.',
    image: familyPhoto,
    link: '#family-pricing',
    externalLink: null,
    externalLinkLabel: null,
  },
  {
    icon: Wand2,
    title: 'Retuše & Záchrana',
    description: 'Oživení starých a poškozených fotografií do nové krásy.',
    image: photoRestoration,
    link: '#restoration-pricing',
    externalLink: null,
    externalLinkLabel: null,
  },
  {
    icon: Briefcase,
    title: 'Firmy & Reportáže',
    description: 'Profesionální reportáže z akcí, plesů a business portréty.',
    image: businessPhoto,
    link: '#corporate-events',
    externalLink: null,
    externalLinkLabel: null,
  },
  {
    icon: Plane,
    title: 'Dron & 360° Reality',
    description: 'Letecké záběry a virtuální prohlídky pro reality a projekty.',
    image: drone360View,
    link: '#real-estate',
    externalLink: 'https://kuula.co/share/collection/7cZyj?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1',
    externalLinkLabel: 'Prohlédnout 360° galerii',
  },
];

const ServicesSection = () => {
  return (
    <section id="sluzby" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Služby
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Co pro vás mohu <span className="italic">udělat</span>
          </h2>
          <p className="section-subheading mx-auto">
            Nabízím širokou škálu fotografických služeb, vždy s důrazem na kvalitu a autenticitu.
          </p>
        </motion.div>

        {/* Services Grid - 5 cards with responsive layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="card-elegant overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 backdrop-blur-sm flex items-center justify-center">
                      <service.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2">
                    <Button variant="goldOutline" size="sm" className="w-full group/btn" asChild>
                      <a href={service.link}>
                        Ceník
                        <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/btn:translate-x-1" />
                      </a>
                    </Button>
                    
                    {service.externalLink && (
                      <Button variant="ghost" size="sm" className="w-full text-accent hover:text-accent/80" asChild>
                        <a href={service.externalLink} target="_blank" rel="noopener noreferrer">
                          {service.externalLinkLabel}
                          <ExternalLink className="w-3.5 h-3.5 ml-1" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
