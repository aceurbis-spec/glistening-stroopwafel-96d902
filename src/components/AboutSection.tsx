import { motion } from 'framer-motion';
import { Camera, Award, Users, Heart } from 'lucide-react';
import brideEmotion from '@/assets/bride-emotion.jpg';
const stats = [{
  icon: Camera,
  value: '15+',
  label: 'let zkušeností'
}, {
  icon: Award,
  value: '200+',
  label: 'svateb'
}, {
  icon: Users,
  value: '1000+',
  label: 'spokojených klientů'
}, {
  icon: Heart,
  value: '∞',
  label: 'láska k práci'
}];
const AboutSection = () => {
  return <section id="o-mne" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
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
        }} className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
              <img alt="Emoce nevěsty před svatbou" className="w-full h-full object-cover" src="/lovable-uploads/7705e29e-d725-409e-96de-c58853b8747d.jpg" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-accent rounded-lg -z-10" />
          </motion.div>

          {/* Content */}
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
        }} className="space-y-6">
            <span className="text-accent font-medium tracking-widest uppercase text-sm">
              O mně
            </span>
            <h2 className="section-heading">
              Fotím příběhy,
              <br />
              <span className="italic">ne jen momentky.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                Od roku 2009 zachycuji ty nejkrásnější momenty v životech lidí. Za tu dobu jsem 
                vyfotil přes <strong className="text-foreground">200 svateb</strong> nejen v České republice, 
                ale i v Německu a na Slovensku.
              </p>
              <p>
                Specializuji se na <strong className="text-foreground">autentickou reportážní fotografii</strong>. 
                Nejsem režisér – jsem neviditelný pozorovatel, který zachytí ty pravé, neplánované momenty. 
                Smích, slzy dojetí, první polibek, tančící babičku.
              </p>
              <p>
                Během své kariéry jsem spolupracoval i s velkými klienty jako <strong className="text-foreground">Mann+Hummel</strong>. 
                Ale nejvíc mě baví právě svatby a rodiny – protože tam vznikají ty nejupřímnější emoce.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border">
              {stats.map((stat, index) => <motion.div key={stat.label} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }} viewport={{
              once: true
            }} className="text-center">
                  <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-heading font-semibold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default AboutSection;