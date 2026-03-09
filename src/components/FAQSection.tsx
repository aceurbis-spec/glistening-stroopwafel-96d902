import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: 'Kdy je nejlepší čas si vás rezervovat?',
    answer:
      'U svatebních termínů (hlavně letní víkendy) doporučuji rezervaci 6–12 měsíců předem. U rodinného focení nebo těhotenského focení stačí obvykle 2–3 týdny dopředu.',
  },
  {
    question: 'Co se stane, když bude na svatbě pršet?',
    answer:
      'Déšť přináší štěstí! Jsem na to připravený, technika je odolná a vždy mám v záloze "mokrou variantu" – krásná krytá místa nebo stylové deštníky. Často v dešti vznikají ty nejromantičtější fotky.',
  },
  {
    question: 'Kdy dostaneme hotové fotografie?',
    answer:
      'Vím, že se těšíte. Proto posílám "ochutnávku" (cca 30–40 fotek) už do 3 dnů od svatby. Kompletní zpracovanou galerii odevzdávám do 5 týdnů.',
  },
  {
    question: 'Poskytujete i neupravené fotografie (RAW)?',
    answer:
      'Neupravené fotografie neposkytuji. Odevzdávám hotové dílo – fotografie, které prošly mým výběrem, úpravou barev a retuší. To je součást mého rukopisu a garance kvality.',
  },
  {
    question: 'Jaké oblečení doporučujete na rodinné focení?',
    answer:
      'Doporučuji oblečení bez velkých nápisů a log. Ideální je sladit se barevně do přírodních tónů (béžová, hnědá, bílá, hořčicová), aby oblečení neodvádělo pozornost od vašich tváří a emocí.',
  },
  {
    question: 'Musím vám pro retuš staré fotky poslat papírový originál?',
    answer:
      'Je to nejlepší varianta – fotku si sám naskenuji v nejvyšší kvalitě na profesionálním skeneru. Pokud to není možné, můžete mi poslat i vámi naskenovaný soubor, ale výsledek závisí na kvalitě vašeho skenu.',
  },
  {
    question: 'Jezdíte fotit i mimo Třebíč?',
    answer:
      'Samozřejmě. Fotím po celé ČR i v zahraničí (mám zkušenosti ze Slovenska i Německa). Cestovné do 20 km od Třebíče je zdarma, nad tento rámec účtuji 5 Kč/km.',
  },
  {
    question: 'Retušujete na fotkách i vrásky nebo pupínky?',
    answer:
      'Ano, ke každé fotce přistupuji individuálně. Dělám citlivou retuš – odstraním dočasné nedokonalosti (pupínky, modřiny), ale zachovávám přirozený vzhled. Nebudu z vás dělat voskové figuríny.',
  },
  {
    question: 'Jak probíhá platba?',
    answer:
      'Pro váš klid je platba rozdělena: 30 % při rezervaci termínu, 30 % v den svatby a zbylých 40 % doplatíte až při předání hotových fotografií.',
  },
  {
    question: 'Natáčíte i video?',
    answer:
      'Ano, jako doplňkovou službu k focení nabízím tvorbu svatebního videoklipu (cca 7 minut). Je to emotivní sestřih celého dne podkreslený hudbou.',
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            FAQ
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Často kladené <span className="italic">otázky</span>
          </h2>
          <p className="section-subheading mx-auto">
            Vše, co potřebujete vědět o focení, retuších a rezervaci.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="card-elegant p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-lg font-heading font-semibold">
                Máte otázky? Máme odpovědi.
              </h3>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-border last:border-b-0"
                >
                  <AccordionTrigger className="text-left font-heading font-medium text-foreground hover:text-accent hover:no-underline py-5 gap-4">
                    <span className="flex items-start gap-3">
                      <span className="text-accent font-semibold text-sm mt-0.5">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pl-9">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
