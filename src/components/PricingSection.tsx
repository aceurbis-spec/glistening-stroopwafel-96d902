import { motion } from 'framer-motion';
import { Check, Star, Film, Clock, Truck, CreditCard, Calendar, Video, Camera, Users, Baby, Sparkles, Palette, ScanLine, Book, Frame, Printer, Building2, UserCircle, Home, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WeddingPriceEstimator from './WeddingPriceEstimator';

const weddingPackages = [
  {
    name: 'BASIC',
    price: '6 990',
    duration: '2 hodiny',
    photos: '150+',
    highlighted: false,
    features: [
      'Příjezd nevěsty',
      'Svatební obřad',
      'Gratulace hostů',
      'Skupinové fotografie',
      'Portréty novomanželů',
    ],
  },
  {
    name: 'STANDARD',
    price: '9 990',
    duration: '4 hodiny',
    photos: '350+',
    highlighted: false,
    features: [
      'Vše z balíčku Basic',
      'Začátek hostiny',
      'Svatební zvyky',
      'Polévka novomanželů',
      'Řezy dortu',
    ],
  },
  {
    name: 'DELUXE',
    price: '12 990',
    duration: '7 hodin',
    photos: '600+',
    highlighted: true,
    badge: 'Nejoblíbenější',
    features: [
      'Ranní přípravy',
      'Celý obřad + hostina',
      'Všechny zvyky',
      'První tanec',
      'Večerní atmosféra',
    ],
  },
  {
    name: 'SUPREME',
    price: '18 490',
    duration: '12 hodin',
    photos: '800+',
    highlighted: false,
    features: [
      'Kompletní den (9:00 - 21:00)',
      'Ranní přípravy obou',
      'Vše až do večera',
      'Večerní párty',
      'Kompletní příběh',
    ],
  },
];

const weddingAddons = [
  {
    icon: Film,
    name: 'Svatební videoklip (Highlight)',
    price: '3 500',
    description: 'Emotivní sestřih cca 7 minut s hudbou.',
  },
  {
    icon: Video,
    name: 'Videoklip + Záznam obřadu',
    price: '6 490',
    description: '~7 min klip + kompletní záznam celého obřadu.',
  },
  {
    icon: Camera,
    name: 'Předsvatební párové focení',
    price: '2 490',
    description: 'Cca 1 hodina, 50 upravených fotografií. Ideální zkouška před svatbou.',
  },
];

const familyPackages = [
  {
    name: 'MINI',
    subtitle: 'Rychlé focení',
    price: '1 990',
    duration: '30 minut',
    photos: '10-15',
    highlighted: false,
    description: 'Exteriér (Třebíč a okolí). Ideální pro menší děti, které dlouho neposedí, nebo pro rychlé aktualizace rodinného alba.',
    features: [
      'Venkovní lokace',
      'Ideální pro batolata',
      '10-15 upravených fotek',
      'Elektronická podoba',
    ],
  },
  {
    name: 'STANDARD',
    subtitle: 'Rodinná pohoda',
    price: '2 990',
    duration: '60 minut',
    photos: '~30',
    highlighted: true,
    badge: 'Nejlepší hodnota',
    description: 'Uvolněná atmosféra, více času na momentky, různé kombinace členů rodiny. Žádný spěch.',
    features: [
      'Více lokací možné',
      'Různé kombinace rodiny',
      '~30 precizně upravených fotek',
      'Elektronická podoba',
    ],
  },
];

const restorationTiers = [
  {
    name: 'DIGITALIZACE & ZÁKLAD',
    price: '49',
    unit: 'ks',
    highlighted: false,
    icon: ScanLine,
    targetAudience: 'Pro zachovalé fotky, které chcete jen dostat do počítače.',
    features: [
      'Skenování ve vysokém rozlišení (600 DPI)',
      'Ořez a otočení',
      'Základní automatická úprava jasu a kontrastu',
      'Bez ruční retuše',
    ],
  },
  {
    name: 'JEMNÁ RETUŠ',
    subtitle: 'Zlatá střední cesta',
    price: '190',
    unit: 'ks',
    highlighted: true,
    badge: 'Doporučeno',
    icon: Sparkles,
    targetAudience: 'Fotky s drobnými vadami, skvrnkami nebo vybledlé.',
    features: [
      'Vše z Digitalizace',
      'Odstranění drobných škrábanců a prachu (mimo obličeje)',
      'Oprava efektu červených očí',
      'Oživení barev / převod do čisté černobílé',
    ],
  },
  {
    name: 'KOMPLETNÍ RESTAUROVÁNÍ',
    subtitle: 'Prémiová služba',
    price: 'od 490',
    unit: 'ks',
    highlighted: false,
    icon: Palette,
    targetAudience: 'Silně poškozené, potrhané fotky nebo pro kolorování.',
    features: [
      'Rekonstrukce chybějících částí (utržené rohy, zlomy přes obličej)',
      'Odstranění výrazných rýh a poškození',
      'Ruční kolorování (obarvení černobílé fotky)',
      'Tato práce může trvat i několik hodin',
    ],
  },
];

const corporateServices = [
  {
    name: 'Reportážní Fotografie',
    headline: 'Firemní akce, Plesy, Konference',
    price: '1 900',
    unit: 'hodinu',
    icon: Building2,
    highlighted: false,
    features: [
      'Dokumentace průběhu akce, atmosféra, momentky',
      'Profesionální editace a rychlé dodání (do 48 hodin)',
      'Webová galerie pro snadné sdílení s hosty',
    ],
    note: 'Cestovné nad 20 km: 10 Kč/km',
  },
  {
    name: 'Business Portréty',
    headline: 'Profesionální portréty zaměstnanců',
    price: '2 900',
    unit: 'balíček',
    icon: UserCircle,
    highlighted: true,
    badge: 'Oblíbené',
    features: [
      'Focení ve vašich prostorách (přivezu ateliérová světla)',
      'Cena zahrnuje focení až 5 osob (každá další +400 Kč)',
      'Každý obdrží 2-3 profesionálně retušované portréty',
      'Licence pro komerční použití (web, sítě, tiskoviny)',
    ],
  },
  {
    name: 'Nemovitosti & 360°',
    headline: 'Realitní foto, Dron & Virtuální prohlídky',
    price: 'od 3 500',
    unit: '',
    icon: Home,
    highlighted: false,
    features: [
      'Kompletní nafocení interiéru a exteriéru (HDR technika)',
      'Záběry z dronu (letecké foto)',
      'Základní 360° virtuální prohlídka (Matterport nebo podobné)',
      'Ideální pro realitní makléře a hotely',
    ],
  },
];

const photoProducts = [
  {
    icon: Book,
    name: 'Luxusní fotoknihy',
    description: 'Pevná vazba, ploché otevírání (Lay-flat), prémiový papír.',
  },
  {
    icon: Frame,
    name: 'Fotoobrazy na plátno',
    description: 'Kvalitní tisk napnutý na dřevěném rámu.',
  },
  {
    icon: Printer,
    name: 'Tisk fotografií',
    description: 'Od formátu 10x15 až po velkoformátové tisky.',
  },
];

const additionalInfo = [
  { icon: Clock, text: 'Dodání: 5 týdnů (Ochutnávka 30-40 fotek do 3 dnů!)' },
  { icon: Calendar, text: 'Formát: USB disk + Webová galerie' },
  { icon: Truck, text: 'Cestovné: 10 Kč/km nad 20 km od Třebíče' },
  { icon: CreditCard, text: 'Platba: 30% rezervace / 30% svatba / 40% předání' },
];

const PricingSection = () => {
  return (
    <section id="cenik" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Wedding Header */}
        <motion.div
          id="wedding-pricing"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 scroll-mt-24"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Ceník
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Svatební <span className="italic">balíčky</span>
          </h2>
          <p className="section-subheading mx-auto">
            Vyberte si balíček, který nejlépe odpovídá vašim potřebám. Každý zahrnuje profesionální zpracování.
          </p>
        </motion.div>

        {/* Wedding Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {weddingPackages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-xl overflow-hidden ${
                pkg.highlighted
                  ? 'bg-primary text-primary-foreground shadow-2xl scale-105 lg:scale-110 z-10'
                  : 'card-elegant'
              }`}
            >
              {pkg.badge && (
                <div className="absolute top-0 left-0 right-0 bg-accent text-accent-foreground text-center py-2 text-sm font-medium flex items-center justify-center gap-2">
                  <Star className="w-4 h-4" />
                  {pkg.badge}
                </div>
              )}

              <div className={`p-6 ${pkg.badge ? 'pt-12' : ''}`}>
                <h3 className="text-lg font-heading font-semibold tracking-wide mb-4">
                  {pkg.name}
                </h3>

                <div className="mb-6">
                  <span className="text-4xl font-heading font-bold">
                    {pkg.price}
                  </span>
                  <span className={`text-sm ${pkg.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {' '}Kč
                  </span>
                </div>

                <div className={`flex items-center gap-4 mb-6 pb-6 border-b ${
                  pkg.highlighted ? 'border-primary-foreground/20' : 'border-border'
                }`}>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{pkg.duration}</div>
                    <div className={`text-xs ${pkg.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      focení
                    </div>
                  </div>
                  <div className={`w-px h-8 ${pkg.highlighted ? 'bg-primary-foreground/20' : 'bg-border'}`} />
                  <div className="text-center">
                    <div className="text-lg font-semibold">{pkg.photos}</div>
                    <div className={`text-xs ${pkg.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      fotek
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        pkg.highlighted ? 'text-gold-light' : 'text-accent'
                      }`} />
                      <span className={pkg.highlighted ? 'text-primary-foreground/90' : ''}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.highlighted ? 'gold' : 'hero'}
                  className="w-full"
                  asChild
                >
                  <a href="#kontakt">Mám zájem</a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Wedding Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-xl font-heading font-semibold text-center mb-8">
            Doplňkové služby k svatbě
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {weddingAddons.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-elegant p-6 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <addon.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-heading font-semibold text-foreground mb-2">
                  {addon.name}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  {addon.description}
                </p>
                <div className="text-2xl font-heading font-bold text-accent">
                  +{addon.price} Kč
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {additionalInfo.map((info, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 rounded-lg bg-secondary"
            >
              <info.icon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span className="text-sm text-muted-foreground">{info.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Wedding Price Calculator - Integrated */}
        <div className="mb-24 py-16 -mx-6 px-6 bg-secondary rounded-2xl">
          <WeddingPriceEstimator />
        </div>

        {/* Family Photography Header */}
        <motion.div
          id="family-pricing"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 scroll-mt-24"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Rodinné focení
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Zachyťte <span className="italic">rodinné</span> chvíle
          </h2>
          <p className="section-subheading mx-auto">
            Přirozené momenty, které zůstanou navždy.
          </p>
        </motion.div>

        {/* Family Pricing Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-8">
          {familyPackages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-xl overflow-hidden ${
                pkg.highlighted
                  ? 'bg-primary text-primary-foreground shadow-2xl'
                  : 'card-elegant'
              }`}
            >
              {pkg.badge && (
                <div className="absolute top-0 left-0 right-0 bg-accent text-accent-foreground text-center py-2 text-sm font-medium flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {pkg.badge}
                </div>
              )}

              <div className={`p-6 ${pkg.badge ? 'pt-12' : ''}`}>
                <div className="flex items-center gap-3 mb-2">
                  {pkg.highlighted ? (
                    <Users className="w-6 h-6 text-gold-light" />
                  ) : (
                    <Baby className="w-6 h-6 text-accent" />
                  )}
                  <h3 className="text-xl font-heading font-semibold tracking-wide">
                    {pkg.name}
                  </h3>
                </div>
                <p className={`text-sm mb-4 ${pkg.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                  {pkg.subtitle}
                </p>

                <div className="mb-4">
                  <span className="text-4xl font-heading font-bold">
                    {pkg.price}
                  </span>
                  <span className={`text-sm ${pkg.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {' '}Kč
                  </span>
                </div>

                <div className={`flex items-center gap-4 mb-4 pb-4 border-b ${
                  pkg.highlighted ? 'border-primary-foreground/20' : 'border-border'
                }`}>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{pkg.duration}</div>
                    <div className={`text-xs ${pkg.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      focení
                    </div>
                  </div>
                  <div className={`w-px h-8 ${pkg.highlighted ? 'bg-primary-foreground/20' : 'bg-border'}`} />
                  <div className="text-center">
                    <div className="text-lg font-semibold">{pkg.photos}</div>
                    <div className={`text-xs ${pkg.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      fotek
                    </div>
                  </div>
                </div>

                <p className={`text-sm mb-4 ${pkg.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {pkg.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        pkg.highlighted ? 'text-gold-light' : 'text-accent'
                      }`} />
                      <span className={pkg.highlighted ? 'text-primary-foreground/90' : ''}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.highlighted ? 'gold' : 'hero'}
                  className="w-full"
                  asChild
                >
                  <a href="#kontakt">Mám zájem</a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Family Travel Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-24"
        >
          <Truck className="w-4 h-4 text-accent" />
          <span>Cestovné: 10 Kč/km nad 20 km od Třebíče</span>
        </motion.div>

        {/* Corporate Photography Header */}
        <motion.div
          id="corporate-events"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 scroll-mt-24"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Pro firmy a pořadatele
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Firemní <span className="italic">fotografie</span>
          </h2>
          <p className="section-subheading mx-auto">
            Profesionální fotodokumentace pro vaše podnikání.
          </p>
        </motion.div>

        {/* Corporate Services Grid */}
        <div id="real-estate" className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8 scroll-mt-24">
          {corporateServices.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-xl overflow-hidden ${
                service.highlighted
                  ? 'bg-primary text-primary-foreground shadow-2xl scale-105 z-10'
                  : 'card-elegant'
              }`}
            >
              {service.badge && (
                <div className="absolute top-0 left-0 right-0 bg-accent text-accent-foreground text-center py-2 text-sm font-medium flex items-center justify-center gap-2">
                  <Star className="w-4 h-4" />
                  {service.badge}
                </div>
              )}

              <div className={`p-6 ${service.badge ? 'pt-12' : ''}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    service.highlighted ? 'bg-primary-foreground/20' : 'bg-accent/10'
                  }`}>
                    <service.icon className={`w-6 h-6 ${service.highlighted ? 'text-gold-light' : 'text-accent'}`} />
                  </div>
                </div>
                
                <h3 className="text-lg font-heading font-semibold tracking-wide mb-1">
                  {service.name}
                </h3>
                <p className={`text-sm mb-4 ${service.highlighted ? 'text-gold-light' : 'text-accent'}`}>
                  {service.headline}
                </p>

                <div className="mb-4 pb-4 border-b border-border">
                  <span className="text-3xl font-heading font-bold">
                    {service.price}
                  </span>
                  <span className={`text-sm ${service.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {service.unit ? ` Kč / ${service.unit}` : ' Kč'}
                  </span>
                </div>

                <ul className="space-y-2 mb-4">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        service.highlighted ? 'text-gold-light' : 'text-accent'
                      }`} />
                      <span className={service.highlighted ? 'text-primary-foreground/90' : ''}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {service.note && (
                  <div className={`flex items-center gap-2 text-xs ${
                    service.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  }`}>
                    <Truck className="w-3 h-3" />
                    <span>{service.note}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Corporate CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <Button variant="hero" size="lg" asChild>
            <a href="#kontakt">Mám zájem o individuální kalkulaci</a>
          </Button>
        </motion.div>

        {/* Photo Restoration Header */}
        <motion.div
          id="restoration-pricing"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 scroll-mt-24"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Retuše a Skenování
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Zachraňte <span className="italic">vzpomínky</span>
          </h2>
          <p className="section-subheading mx-auto">
            Oživte staré fotografie a uchovejte rodinné dědictví pro další generace.
          </p>
        </motion.div>

        {/* Restoration Services Grid - 3 Tiers */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-6">
          {restorationTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-xl overflow-hidden ${
                tier.highlighted
                  ? 'bg-primary text-primary-foreground shadow-2xl scale-105 z-10'
                  : 'card-elegant'
              }`}
            >
              {tier.badge && (
                <div className="absolute top-0 left-0 right-0 bg-accent text-accent-foreground text-center py-2 text-sm font-medium flex items-center justify-center gap-2">
                  <Star className="w-4 h-4" />
                  {tier.badge}
                </div>
              )}

              <div className={`p-6 ${tier.badge ? 'pt-12' : ''}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tier.highlighted ? 'bg-primary-foreground/20' : 'bg-accent/10'
                  }`}>
                    <tier.icon className={`w-5 h-5 ${tier.highlighted ? 'text-gold-light' : 'text-accent'}`} />
                  </div>
                </div>
                
                <h3 className="text-lg font-heading font-semibold tracking-wide mb-1">
                  {tier.name}
                </h3>
                {tier.subtitle && (
                  <p className={`text-xs mb-4 ${tier.highlighted ? 'text-gold-light' : 'text-accent'}`}>
                    {tier.subtitle}
                  </p>
                )}
                {!tier.subtitle && <div className="mb-4" />}

                <div className="mb-4">
                  <span className="text-3xl font-heading font-bold">
                    {tier.price}
                  </span>
                  <span className={`text-sm ${tier.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {' '}Kč / {tier.unit}
                  </span>
                </div>

                <p className={`text-sm mb-4 pb-4 border-b ${
                  tier.highlighted 
                    ? 'text-primary-foreground/80 border-primary-foreground/20' 
                    : 'text-muted-foreground border-border'
                }`}>
                  {tier.targetAudience}
                </p>

                <ul className="space-y-2">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        tier.highlighted ? 'text-gold-light' : 'text-accent'
                      }`} />
                      <span className={tier.highlighted ? 'text-primary-foreground/90' : ''}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Restoration Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground italic mb-24 max-w-2xl mx-auto"
        >
          U silně poškozených fotografií cenu konzultujeme předem.
        </motion.div>

        {/* Photo Products Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Fotoprodukty
          </span>
          <h2 className="section-heading mt-3 mb-4">
            Uchovejte vzpomínky <span className="italic">hmatatelně</span>
          </h2>
          <p className="section-subheading mx-auto">
            Prémiové produkty pro vaše nejkrásnější fotografie.
          </p>
        </motion.div>

        {/* Photo Products Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
          {photoProducts.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-elegant p-6 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <product.icon className="w-7 h-7 text-accent" />
              </div>
              <h4 className="font-heading font-semibold text-foreground mb-2">
                {product.name}
              </h4>
              <p className="text-muted-foreground text-sm">
                {product.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Photo Products CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground text-sm mb-4">
            Ceny na vyžádání dle konkrétních požadavků
          </p>
          <Button variant="goldOutline" asChild>
            <a href="#kontakt">Poptat fotoprodukty</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
