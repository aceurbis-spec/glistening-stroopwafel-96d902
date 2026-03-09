import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Cookies = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <Button variant="ghost" asChild className="mb-8">
            <Link to="/" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Zpět na hlavní stránku
            </Link>
          </Button>

          <h1 className="text-3xl md:text-4xl font-heading font-medium mb-8">
            Zásady používání cookies
          </h1>

          <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
            <section>
              <h2 className="text-xl font-heading font-medium text-foreground mb-3">
                Co jsou cookies?
              </h2>
              <p>
                Cookies jsou malé textové soubory, které se ukládají do vašeho zařízení 
                při návštěvě webových stránek. Pomáhají nám zlepšovat vaši uživatelskou 
                zkušenost a analyzovat návštěvnost webu.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-medium text-foreground mb-3">
                Jaké cookies používáme?
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Nezbytné cookies:</strong> Zajišťují základní funkce webu, 
                  jako je navigace a přístup k zabezpečeným oblastem.
                </li>
                <li>
                  <strong>Analytické cookies:</strong> Pomáhají nám pochopit, 
                  jak návštěvníci používají náš web.
                </li>
                <li>
                  <strong>Funkční cookies:</strong> Umožňují zapamatovat si vaše 
                  preference a nastavení.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-heading font-medium text-foreground mb-3">
                Jak spravovat cookies?
              </h2>
              <p>
                Cookies můžete kdykoliv smazat nebo zablokovat v nastavení svého 
                prohlížeče. Mějte však na paměti, že některé funkce webu nemusí 
                bez cookies správně fungovat.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-medium text-foreground mb-3">
                Kontakt
              </h2>
              <p>
                Máte-li dotazy ohledně našich zásad cookies, kontaktujte nás na{' '}
                <a 
                  href="mailto:info@urbisfoto.com" 
                  className="text-primary hover:underline"
                >
                  info@urbisfoto.com
                </a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Cookies;
