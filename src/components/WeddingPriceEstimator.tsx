import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Sparkles, Car, Gift, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const packages = [
  { id: 'basic', name: 'BASIC', price: 6990, duration: '2 hodiny', photos: '150+' },
  { id: 'standard', name: 'STANDARD', price: 9990, duration: '4 hodiny', photos: '350+' },
  { id: 'deluxe', name: 'DELUXE', price: 12990, duration: '7 hodin', photos: '600+', popular: true },
  { id: 'supreme', name: 'SUPREME', price: 18490, duration: '12 hodin', photos: '800+' },
];

const addons = [
  { id: 'video', name: 'Svatební videoklip (Highlight)', price: 3500 },
  { id: 'video-ceremony', name: 'Videoklip + Záznam obřadu', price: 6490 },
  { id: 'prewedding', name: 'Předsvatební párové focení (1h, 50 fotek)', price: 2490 },
];

const upsells = [
  { id: 'instax', name: 'Zapůjčení Instax fotoaparátu (+ 10 snímků)', price: 990, note: 'Skvělá zábava pro hosty a do knihy přání.' },
  { id: 'express', name: 'Expresní zpracování do 7 dnů', price: 2900, note: 'Standardní doba dodání je 5 týdnů.' },
  { id: 'giftbox', name: 'Luxusní dřevěný box s tisky (20 ks) a USB', price: 1490 },
];

const vipServices = [
  { 
    id: 'social-media', 
    emoji: '📱',
    name: 'Váš osobní "Social Media" tvůrce', 
    price: 3490, 
    description: 'Nečekejte týdny na video. Během dne točím střípky na iPhone a už do 24 hodin vám pošlu sestříhaná Reels, kterými se můžete hned pochlubit. Vy i svědci můžete nechat mobily v kapsách.' 
  },
  { 
    id: 'audio-guestbook', 
    emoji: '☎️',
    name: 'Audio vzpomínky & Retro telefon', 
    price: 2990, 
    description: 'Mnohem osobnější než psaná kniha. Hosté zvednou sluchátko starého telefonu a namluví vám vzkaz nebo radu do života. Uslyšíte hlasy babiček i smích přátel navždy.' 
  },
  { 
    id: 'same-day-edit', 
    emoji: '🎬',
    name: 'Emoce ještě ten večer (Promítání fotek)', 
    price: 3900, 
    description: 'Nejsilnější zážitek večera. Přímo na hostině vyberu a upravím cca 30 nejlepších fotek z obřadu a dne, které promítneme na plátno. Slzy dojetí zaručeny.' 
  },
  { 
    id: 'onsite-printing', 
    emoji: '🖨️',
    name: 'Tisk fotek na místě (Dárek pro hosty)', 
    price: 2490, 
    description: 'Hosté neodchází s prázdnou. Vyfotím skupinku a za minutu drží v ruce kvalitní vytištěnou fotografii (10x15 cm) jako památku na váš den. V ceně 50 ks.' 
  },
];

const WeddingPriceEstimator = () => {
  const [selectedPackage, setSelectedPackage] = useState('deluxe');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [selectedUpsells, setSelectedUpsells] = useState<string[]>([]);
  const [selectedVipServices, setSelectedVipServices] = useState<string[]>([]);
  const [kilometers, setKilometers] = useState('');
  const [extraHours, setExtraHours] = useState(0);

  const travelCost = useMemo(() => {
    const km = parseInt(kilometers) || 0;
    const chargeableKm = Math.max(0, km - 20);
    return chargeableKm * 10;
  }, [kilometers]);

  const extraHoursCost = useMemo(() => {
    return extraHours * 1500;
  }, [extraHours]);

  const upsellsCost = useMemo(() => {
    return selectedUpsells.reduce((sum, upsellId) => {
      const upsell = upsells.find((u) => u.id === upsellId);
      return sum + (upsell?.price || 0);
    }, 0);
  }, [selectedUpsells]);

  const vipServicesCost = useMemo(() => {
    return selectedVipServices.reduce((sum, serviceId) => {
      const service = vipServices.find((s) => s.id === serviceId);
      return sum + (service?.price || 0);
    }, 0);
  }, [selectedVipServices]);

  const totalPrice = useMemo(() => {
    const packagePrice = packages.find((p) => p.id === selectedPackage)?.price || 0;
    const addonsPrice = selectedAddons.reduce((sum, addonId) => {
      const addon = addons.find((a) => a.id === addonId);
      return sum + (addon?.price || 0);
    }, 0);
    return packagePrice + addonsPrice + travelCost + extraHoursCost + upsellsCost + vipServicesCost;
  }, [selectedPackage, selectedAddons, travelCost, extraHoursCost, upsellsCost, vipServicesCost]);

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleUpsellToggle = (upsellId: string) => {
    setSelectedUpsells((prev) =>
      prev.includes(upsellId)
        ? prev.filter((id) => id !== upsellId)
        : [...prev, upsellId]
    );
  };

  const handleVipServiceToggle = (serviceId: string) => {
    setSelectedVipServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('cs-CZ');
  };

  const scrollToBooking = () => {
    const contactSection = document.getElementById('kontakt');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="kalkulacka" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-accent font-medium tracking-widest uppercase text-sm">
          Interaktivní kalkulačka
        </span>
        <h3 className="text-2xl md:text-3xl font-heading font-medium mt-3 mb-4">
          Spočítejte si <span className="italic">cenu svatby</span>
        </h3>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Sestavte si vlastní balíček a okamžitě zjistěte odhadovanou cenu.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <div className="card-elegant p-8 lg:p-10">
          {/* Package Selection */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-accent" />
              </div>
              <h4 className="text-lg font-heading font-semibold">
                1. Vyberte balíček
              </h4>
            </div>

            <RadioGroup
              value={selectedPackage}
              onValueChange={setSelectedPackage}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {packages.map((pkg) => (
                <div key={pkg.id} className="relative">
                  <Label
                    htmlFor={`calc-${pkg.id}`}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      selectedPackage === pkg.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value={pkg.id} id={`calc-${pkg.id}`} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-heading font-semibold">
                            {pkg.name}
                          </span>
                          {pkg.popular && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-accent text-accent-foreground rounded-full">
                              <Sparkles className="w-3 h-3" />
                              Oblíbený
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {pkg.duration} • {pkg.photos} fotek
                        </span>
                      </div>
                    </div>
                    <span className="font-heading font-bold text-lg">
                      {formatPrice(pkg.price)} Kč
                    </span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Add-ons */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-accent" />
              </div>
              <h4 className="text-lg font-heading font-semibold">
                2. Doplňkové služby
              </h4>
            </div>

            <div className="space-y-3">
              {addons.map((addon) => (
                <Label
                  key={addon.id}
                  htmlFor={`calc-addon-${addon.id}`}
                  className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    selectedAddons.includes(addon.id)
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id={`calc-addon-${addon.id}`}
                      checked={selectedAddons.includes(addon.id)}
                      onCheckedChange={() => handleAddonToggle(addon.id)}
                    />
                    <span className="font-medium">{addon.name}</span>
                  </div>
                  <span className="font-heading font-semibold text-accent">
                    +{formatPrice(addon.price)} Kč
                  </span>
                </Label>
              ))}
            </div>
          </div>

          {/* Travel Costs */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Car className="w-5 h-5 text-accent" />
              </div>
              <h4 className="text-lg font-heading font-semibold">
                3. Cestovné
              </h4>
            </div>

            <div className="space-y-3">
              <div>
                <Label htmlFor="calc-kilometers" className="text-sm font-medium mb-2 block">
                  Kolik km celkem ujedeme? (tam i zpět)
                </Label>
                <Input
                  id="calc-kilometers"
                  type="number"
                  placeholder="Např. 100"
                  value={kilometers}
                  onChange={(e) => setKilometers(e.target.value)}
                  min="0"
                  className="max-w-xs"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Počítáno z Třebíče. Prvních 20 km je zdarma, zadejte prosím celkovou vzdálenost.
                </p>
              </div>

              {travelCost > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl border-2 border-accent bg-accent/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Cena za dopravu</span>
                    <span className="font-heading font-semibold text-accent">
                      +{formatPrice(travelCost)} Kč
                    </span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Upsells Section */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Gift className="w-5 h-5 text-accent" />
              </div>
              <h4 className="text-lg font-heading font-semibold">
                4. Vylepšete si svůj balíček
              </h4>
            </div>

            <div className="space-y-3">
              {/* Extra Hours Counter */}
              <div className="p-4 rounded-xl border-2 border-border hover:border-accent/50 transition-all duration-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <span className="font-medium">Hodina focení navíc (nad rámec balíčku)</span>
                      <p className="text-xs text-muted-foreground">Když se zábava protáhne.</p>
                    </div>
                  </div>
                  <span className="font-heading font-semibold text-accent whitespace-nowrap">
                    +1 500 Kč/h
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setExtraHours(Math.max(0, extraHours - 1))}
                    disabled={extraHours === 0}
                    className="w-10 h-10 p-0"
                  >
                    −
                  </Button>
                  <span className="font-heading font-semibold text-lg w-8 text-center">
                    {extraHours}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setExtraHours(extraHours + 1)}
                    className="w-10 h-10 p-0"
                  >
                    +
                  </Button>
                  {extraHoursCost > 0 && (
                    <span className="ml-auto font-heading font-semibold text-accent">
                      +{formatPrice(extraHoursCost)} Kč
                    </span>
                  )}
                </div>
              </div>

              {/* Upsell Checkboxes */}
              {upsells.map((upsell) => (
                <Label
                  key={upsell.id}
                  htmlFor={`calc-upsell-${upsell.id}`}
                  className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    selectedUpsells.includes(upsell.id)
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id={`calc-upsell-${upsell.id}`}
                      checked={selectedUpsells.includes(upsell.id)}
                      onCheckedChange={() => handleUpsellToggle(upsell.id)}
                    />
                    <div>
                      <span className="font-medium">{upsell.name}</span>
                      {upsell.note && (
                        <p className="text-xs text-muted-foreground">{upsell.note}</p>
                      )}
                    </div>
                  </div>
                  <span className="font-heading font-semibold text-accent whitespace-nowrap">
                    +{formatPrice(upsell.price)} Kč
                  </span>
                </Label>
              ))}
            </div>
          </div>

          {/* VIP Services Section */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-accent" />
              </div>
              <h4 className="text-lg font-heading font-semibold">
                5. ⭐ VIP Služby & Trendy 2025
              </h4>
            </div>

            <div className="space-y-4">
              {vipServices.map((service) => (
                <Label
                  key={service.id}
                  htmlFor={`calc-vip-${service.id}`}
                  className={`block p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    selectedVipServices.includes(service.id)
                      ? 'border-accent bg-accent/5'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id={`calc-vip-${service.id}`}
                      checked={selectedVipServices.includes(service.id)}
                      onCheckedChange={() => handleVipServiceToggle(service.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="font-semibold text-foreground">
                          {service.emoji} {service.name}
                        </span>
                        <span className="font-heading font-bold text-accent whitespace-nowrap">
                          + {formatPrice(service.price)} Kč
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </Label>
              ))}
            </div>
          </div>

          {/* Total Price */}
          <div className="border-t border-border pt-8">
            <div className="text-center mb-6">
              <span className="text-muted-foreground text-sm uppercase tracking-widest">
                Odhadovaná cena
              </span>
              <motion.div
                key={totalPrice}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="mt-2"
              >
                <span className="text-5xl lg:text-6xl font-heading font-bold gold-gradient">
                  {formatPrice(totalPrice)} Kč
                </span>
              </motion.div>
            </div>

            <Button
              variant="hero"
              size="xl"
              className="w-full"
              onClick={scrollToBooking}
            >
              Mám zájem o tuto sestavu
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WeddingPriceEstimator;
