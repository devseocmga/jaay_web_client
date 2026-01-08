import Link from 'next/link'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Separator } from './ui/separator'
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Phone,
  Mail,
  MapPin,
  Clock,
  CreditCard,
  Truck,
  Shield,
  RotateCcw
} from 'lucide-react'

export function ModernFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Services section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Livraison gratuite</h4>
                <p className="text-sm text-gray-400">À Dakar en 24h</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Paiement sécurisé</h4>
                <p className="text-sm text-gray-400">100% sécurisé</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <RotateCcw className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Retour gratuit</h4>
                <p className="text-sm text-gray-400">30 jours</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Phone className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Support 24/7</h4>
                <p className="text-sm text-gray-400">Assistance client</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">J</span>
              </div>
              <span className="text-2xl font-bold text-white">JAAY</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre boutique en ligne de confiance au Sénégal. Découvrez notre large sélection de produits de qualité avec une livraison rapide.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Dakar, Sénégal</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+221 77 123 45 67</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@jaay.sn</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span>Lun-Sam: 8h-20h</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Liens rapides</h3>
            <div className="space-y-2">
              {[
                { name: 'À propos', href: '/about' },
                { name: 'Contact', href: '/contact' },
                { name: 'Promotions', href: '/promotions' },
                { name: 'Nouveautés', href: '/nouveautes' },
                { name: 'Meilleures ventes', href: '/meilleures-ventes' },
                { name: 'Blog', href: '/blog' }
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-gray-400 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Customer service */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Service client</h3>
            <div className="space-y-2">
              {[
                { name: 'Mon compte', href: '/account' },
                { name: 'Mes commandes', href: '/orders' },
                { name: 'Suivi de commande', href: '/tracking' },
                { name: 'Retours & Remboursements', href: '/returns' },
                { name: 'FAQ', href: '/faq' },
                { name: 'Conditions générales', href: '/terms' }
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-gray-400 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Newsletter</h3>
            <p className="text-sm text-gray-400">
              Inscrivez-vous pour recevoir nos dernières offres et nouveautés.
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Votre email"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-primary"
              />
              <Button className="w-full">
                S'inscrire
              </Button>
            </div>
            
            {/* Social media */}
            <div className="pt-4">
              <h4 className="text-sm font-semibold text-white mb-3">Suivez-nous</h4>
              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="p-2 border-gray-700 hover:border-primary">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="p-2 border-gray-700 hover:border-primary">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="p-2 border-gray-700 hover:border-primary">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="p-2 border-gray-700 hover:border-primary">
                  <Youtube className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Bottom footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-400">
            © 2024 JAAY. Tous droits réservés. Développé par CMGA.
          </div>
          
          {/* Payment methods */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Paiement sécurisé:</span>
            <div className="flex items-center gap-2">
              <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center">
                <CreditCard className="h-3 w-3 text-white" />
              </div>
              <div className="w-8 h-5 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">OM</span>
              </div>
              <div className="w-8 h-5 bg-yellow-500 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">WV</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
