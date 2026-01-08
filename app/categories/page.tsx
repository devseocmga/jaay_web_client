'use client'

import { ModernLayout } from "@/components/modern-layout"
import { ModernProductGrid } from "@/components/modern-product-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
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
  ArrowRight,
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
  'from-blue-500 to-blue-600',
  'from-purple-500 to-purple-600',
  'from-green-500 to-green-600',
  'from-yellow-500 to-yellow-600',
  'from-pink-500 to-pink-600',
  'from-indigo-500 to-indigo-600',
  'from-red-500 to-red-600',
  'from-teal-500 to-teal-600',
  'from-gray-500 to-gray-600',
  'from-rose-500 to-rose-600',
  'from-orange-500 to-orange-600',
  'from-amber-500 to-amber-600',
  'from-lime-500 to-lime-600',
  'from-emerald-500 to-emerald-600'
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

export default function CategoriesPage() {
  // Récupérer les catégories dynamiquement
  const { data: categoriesData, isLoading } = useQuery({
    queryKey: ["categories", "all"],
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
        {/* Header */}
        <section className="bg-white border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Toutes nos catégories
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                Explorez notre large gamme de produits organisés par catégories pour trouver exactement ce que vous cherchez.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{categories.length} catégories</span>
                {categories.length > 0 && (
                  <>
                    <span>•</span>
                    <span>Découvrez nos produits par catégorie</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="h-full border-0 shadow-sm overflow-hidden">
                  <div className="h-24 bg-gray-200 animate-pulse"></div>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Categories Grid */}
          {!isLoading && categories.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {categories.map((category, index) => {
                const Icon = getIconForCategory(category.name)
                const colorClass = categoryColors[index % categoryColors.length]
                
                return (
                  <Link key={category.id} href={`/categories/${category.id}`} className="group">
                    <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
                      <div className={`h-24 bg-gradient-to-r ${colorClass} relative`}>
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="absolute top-4 right-4">
                          <Icon className="h-8 w-8 text-white/80" />
                        </div>
                        <div className="absolute bottom-4 left-4">
                          <Badge className="bg-white/20 text-white border-white/30">
                            Catégorie
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="space-y-3">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">
                            {category.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Découvrez tous nos produits dans cette catégorie
                          </p>
                          <div className="flex items-center text-primary text-sm font-medium">
                            Découvrir
                            <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && categories.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune catégorie disponible</h3>
              <p className="text-gray-500">Les catégories seront bientôt disponibles.</p>
            </div>
          )}

          {/* Popular Products Section */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Produits populaires</h2>
                <p className="text-gray-600 mt-1">Les plus vendus dans toutes les catégories</p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/products">
                  Voir tous les produits
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <ModernProductGrid showFilters={false} title="" usePopular={true} />
          </section>
        </div>
      </div>
    </ModernLayout>
  )
}
