import { motion } from 'framer-motion';
import { Gift, Heart, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import vintageCar from '@/assets/vintage-car.jpg';
const VouchersSection = () => {
  return <section id="poukazy" className="py-20 lg:py-32 bg-secondary overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }} className="order-2 lg:order-1">
            <span className="text-accent font-medium tracking-widest uppercase text-sm">
              Dárkové poukazy
            </span>
            <h2 className="section-heading mt-3 mb-6">
              Darujte <span className="italic">vzpomínky</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              Hledáte originální dárek pro někoho blízkého? Darujte fotografické focení – 
              dar, který zůstane navždy. Ideální pro páry, rodiny, nastávající maminky 
              nebo jako svatební dar.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-foreground">Krásné balení</h4>
                  <p className="text-sm text-muted-foreground">Elegantní poukaz připravený k darování</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-foreground">Osobní přístup</h4>
                  <p className="text-sm text-muted-foreground">Přizpůsobím focení přesně podle přání</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-foreground">Flexibilní hodnota</h4>
                  <p className="text-sm text-muted-foreground">Vyberte částku podle vašich možností</p>
                </div>
              </div>
            </div>

            <Button variant="gold" size="lg" asChild>
              <a href="#kontakt">Objednat poukaz</a>
            </Button>
          </motion.div>

          {/* Image */}
          <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }} className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <img alt="Nevěsta v retro autě - svatební fotografie" className="w-full h-full object-cover" src="/lovable-uploads/6dd07c48-b36c-4c14-a014-803408ff2be4.jpg" />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-accent rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>;
};
export default VouchersSection;