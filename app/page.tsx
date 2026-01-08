'use client'

import { ModernLayout } from "@/components/modern-layout"
import { ModernProductGrid } from "@/components/modern-product-grid"
import { PromoBanner } from "@/components/promo-banner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  TrendingUp, 
  Star, 
  Zap, 
  Shield, 
  Truck, 
  Headphones,
  ArrowRight,
  Percent,
  Smartphone,
  Laptop,
  Camera,
  Watch,
  Gamepad2,
  Shirt,
  Home,
  Car,
  Heart,
  Baby,
  Book,
  Dumbbell,
  Utensils,
  Package
} from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getAllCategories } from "@/lib/actions/categories-action"

// Icônes par défaut pour les catégories
const categoryIcons: Record<string, any> = {
  'électronique': Smartphone,
  'ordinateurs': Laptop,
  'audio': Headphones,
  'photo': Camera,
  'montres': Watch,
  'gaming': Gamepad2,
  'mode': Shirt,
  'maison': Home,
  'auto': Car,
  'santé': Heart,
  'bébé': Baby,
  'livres': Book,
  'sport': Dumbbell,
  'alimentation': Utensils,
  'default': Package
}

const categoryColors = [
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-green-100 text-green-700',
  'bg-yellow-100 text-yellow-700',
  'bg-pink-100 text-pink-700',
  'bg-indigo-100 text-indigo-700',
  'bg-red-100 text-red-700',
  'bg-teal-100 text-teal-700',
  'bg-orange-100 text-orange-700',
  'bg-cyan-100 text-cyan-700'
]

const getIconForCategory = (categoryName: string) => {
  const name = categoryName.toLowerCase()
  for (const [key, icon] of Object.entries(categoryIcons)) {
    if (name.includes(key)) {
      return icon
    }
  }
  return categoryIcons.default
}

export default function HomePage() {
  // Récupérer les catégories dynamiquement
  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories", "homepage"],
    queryFn: async () => {
      const response = await getAllCategories()
      if (!response.success || !response.data) {
        return []
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const categories = categoriesData ?? []
  return (
    <ModernLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section - Compact */}
        <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Bienvenue chez{" "}
                <span
                  className="text-white animate-jaay"
                  style={{
                    textShadow:
                      "0 0 8px rgba(59,130,246,0.09), 0 1px 6px rgba(59,130,246,0.30)",
                  }}
                >
                  JAAY
                </span>
                <style>
                  {`
                    @keyframes jaaySoftPulse {
                      0% {
                        text-shadow:
                          0 0 8px rgba(59,130,246,0.09),
                          0 1px 6px rgba(59,130,246,0.10);
                        filter: brightness(1);
                        letter-spacing: 0.01em;
                      }
                      48% {
                        text-shadow:
                          0 0 18px rgba(59,130,246,0.17),
                          0 1px 9px rgba(59,130,246,0.13);
                        filter: brightness(1.02);
                        letter-spacing: 0.03em;
                      }
                      52% {
                        text-shadow:
                          0 0 18px rgba(59,130,246,0.17),
                          0 1px 9px rgba(59,130,246,0.13);
                        filter: brightness(1.02);
                        letter-spacing: 0.03em;
                      }
                      100% {
                        text-shadow:
                          0 0 8px rgba(59,130,246,0.09),
                          0 1px 6px rgba(59,130,246,0.10);
                        filter: brightness(1);
                        letter-spacing: 0.01em;
                      }
                    }
                    .animate-jaay {
                      animation: jaaySoftPulse 3.2s ease-in-out infinite;
                      display: inline-block;
                      transition: color 0.2s;
                    }
                  `}
                </style>
              </h1>
              <p className="text-lg text-primary-foreground/90 mb-6">
                Découvrez notre sélection de produits de qualité avec livraison rapide au Sénégal
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/products">
                    Découvrir nos produits
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-primary hover:bg-primary hover:text-white" asChild>
                  <Link href="/promotions">
                    <Percent className="mr-2 h-4 w-4" />
                    Voir les promotions
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 space-y-12">
     

          

          {/* Featured Products */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Produits tendance</h2>
              <Badge className="bg-red-500 hover:bg-red-600 text-white">Hot</Badge>
            </div>
            <ModernProductGrid showFilters={false} usePopular={true} />
          </section>

          {/* Categories Preview */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Catégories populaires</h2>
              <Button variant="ghost" asChild>
                <Link href="/categories">
                  Voir tout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            {/* Loading State */}
            {categoriesLoading && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="border-0 shadow-sm">
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse mx-auto mb-3"></div>
                      <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto animate-pulse"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Categories Grid */}
            {!categoriesLoading && categories.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {categories.slice(0, 6).map((category, index) => {
                  const Icon = getIconForCategory(category.name)
                  const colorClass = categoryColors[index % categoryColors.length]
                  
                  return (
                    <Link
                      key={category.id}
                      href={`/categories/${category.id}`}
                      className="group"
                    >
                      <Card className="hover:shadow-md transition-all duration-200 border-0 shadow-sm">
                        <CardContent className="p-4 text-center">
                          <div className={`w-12 h-12 rounded-full ${colorClass} flex items-center justify-center mx-auto mb-3`}>
                            <Icon className="h-6 w-6" />
                          </div>
                          <h3 className="font-medium group-hover:text-primary transition-colors text-sm">
                            {category.name}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-1">
                            Catégorie
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            )}

            {/* Empty State */}
            {!categoriesLoading && categories.length === 0 && (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">Aucune catégorie disponible pour le moment.</p>
              </div>
            )}
          </section>

          {/* Promotions Banner - Dynamique */}
          <PromoBanner />

            {/* Features Cards */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Livraison rapide</h3>
                <p className="text-sm text-muted-foreground">
                  Livraison gratuite à Dakar en 24h
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Paiement sécurisé</h3>
                <p className="text-sm text-muted-foreground">
                  Transactions 100% sécurisées
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Support 24/7</h3>
                <p className="text-sm text-muted-foreground">
                  Assistance client disponible
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="font-semibold mb-2">Qualité garantie</h3>
                <p className="text-sm text-muted-foreground">
                  Produits authentiques certifiés
                </p>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </ModernLayout>
  )
}