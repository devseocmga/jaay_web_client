'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { 
  Search, 
  ShoppingCart, 
  User, 
  Heart,
  Phone,
  Mail,
  MapPin
} from 'lucide-react'

export function ModernHeader() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="h-3 w-3" />
                <span>+221 77 123 45 67</span>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <Mail className="h-3 w-3" />
                <span>contact@jaay.sn</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3" />
              <span>Livraison gratuite à Dakar</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">J</span>
            </div>
            <span className="text-2xl font-bold text-primary">JAAY</span>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Rechercher des produits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 w-full border-gray-300 focus:border-primary focus:ring-primary rounded-lg"
              />
              <Button 
                size="sm" 
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
              >
                Rechercher
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Wishlist */}
            <Button variant="ghost" size="sm" className="relative">
              <Heart className="h-5 w-5" />
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                2
              </Badge>
            </Button>

            {/* Cart */}
            <Button variant="ghost" size="sm" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                3
              </Badge>
            </Button>

            {/* User account */}
            <Button variant="ghost" size="sm">
              <User className="h-5 w-5" />
              <span className="hidden md:inline ml-2">Compte</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Quick navigation */}
      <div className="border-t border-gray-100 py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-8 text-sm">
            <Link href="/promotions" className="text-red-600 font-medium hover:text-red-700">
              🔥 Promotions
            </Link>
            <Link href="/nouveautes" className="text-gray-600 hover:text-primary">
              Nouveautés
            </Link>
            <Link href="/meilleures-ventes" className="text-gray-600 hover:text-primary">
              Meilleures ventes
            </Link>
            <Link href="/livraison-gratuite" className="text-green-600 hover:text-green-700">
              Livraison gratuite
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}