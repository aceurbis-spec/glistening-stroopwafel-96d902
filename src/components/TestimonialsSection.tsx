import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const testimonials = [
  {
    headline: 'Ochutnávka fotek nás dostala!',
    quote:
      'Byli jsme neuvěřitelně překvapeni rychlostí. Prvních 40 fotek jsme měli v e-mailu už v neděli večer po svatbě! Díky tomu jsme mohli hned sdílet zážitky s přáteli. Celá galerie pak dorazila přesně podle domluvy. Nádherná práce.',
    author: 'Jana a Tomáš',
    location: 'Svatba, Třebíč',
  },
  {
    headline: 'Manžel se nerad fotí, ale tohle si užil',
    quote:
      'Měli jsme obavy z párového focení, protože ani jeden z nás není model. Přístup byl ale tak přirozený a uvolněný, že jsme na objektiv úplně zapomněli. Žádné křečovité pózy, jen my dva a smích. Výsledek je autentický a přesně takový, jaký jsme chtěli.',
    author: 'Lenka K.',
    location: 'Svatba, Brno',
  },
  {
    headline: 'Zachránil nám jedinou památku na pradědečka',
    quote:
      'Našla jsem na půdě poškozenou a vybledlou fotku z roku 1930. Nedoufala jsem, že s tím půjde něco udělat, ale výsledek mě rozplakal. Fotka je ostrá, vyretušovaná a kolorování jí vdechlo nový život. Děkujeme za záchranu rodinného dědictví.',
    author: 'Miroslava H.',
    location: 'Retuš fotografie',
  },
  {
    headline: 'Profesionál, o kterém ani nevíte',
    quote:
      'Na svatbě byl všude, kde se něco dělo, ale přitom jsme o něm vůbec nevěděli. Při obřadu byl neviditelný, nerušil cvakáním ani pohybem, a přesto zachytil ty nejdojemnější momenty a slzy štěstí. Takhle si představuji profíka.',
    author: 'Martin a Veronika',
    location: 'Svatba, Znojmo',
  },
  {
    headline: 'Trpělivost s dětmi na jedničku',
    quote:
      'Rodinné focení s našimi třemi dětmi (včetně batolete) jsem viděla černě, ale nakonec to byla zábava. Skvělý přístup k dětem, spousta trpělivosti a ve výsledku máme krásné momentky, kde se všichni smějí. Určitě se vrátíme.',
    author: 'Rodina Novákova',
    location: 'Rodinné focení',
  },
  {
    headline: 'Moderní prezentace naší firmy',
    quote:
      'Potřebovali jsme na web 360° prohlídku našich prostor a fotky z dronu. Realizace byla rychlá, technicky perfektní a výstup nám pomohl zatraktivnit web pro zákazníky. Oceňuji flexibilitu a domluvu.',
    author: 'Aleš D.',
    location: 'Firemní služby',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="reference" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Reference
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Co říkají <span className="italic">klienti</span>
          </h2>
          <p className="section-subheading mx-auto">
            Autentické ohlasy od párů a rodin, kterým jsem měl tu čest fotit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <div className="h-full">
                    <div className="card-elegant p-8 h-full flex flex-col bg-background">
                      {/* Quote Icon */}
                      <div className="mb-4">
                        <Quote className="w-10 h-10 text-accent fill-accent/20" />
                      </div>

                      {/* Headline */}
                      <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                        "{testimonial.headline}"
                      </h3>

                      {/* Quote Text */}
                      <p className="font-heading italic text-muted-foreground leading-relaxed flex-1 mb-6">
                        {testimonial.quote}
                      </p>

                      {/* Author */}
                      <div className="pt-4 border-t border-border">
                        <p className="font-semibold text-foreground">
                          {testimonial.author}
                        </p>
                        <p className="text-sm text-accent">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-center gap-4 mt-8">
              <CarouselPrevious className="static translate-y-0 bg-background border-border hover:bg-accent hover:text-accent-foreground" />
              <CarouselNext className="static translate-y-0 bg-background border-border hover:bg-accent hover:text-accent-foreground" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
