'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Package, Smartphone, Laptop, Headphones, Camera, Watch, Gamepad2, Shirt, Home, Car, Heart, Baby, Book, Dumbbell, Utensils, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useQuery } from '@tanstack/react-query'
import { getAllCategories } from '@/lib/actions/categories-action'
import { getPromotionProducts } from '@/lib/actions/products-action'
import { useAuth } from '@/lib/auth-context'
import { useFavorites } from '@/lib/favorites-context'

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

const getIconForCategory = (categoryName: string) => {
  const name = categoryName.toLowerCase()
  for (const [key, icon] of Object.entries(categoryIcons)) {
    if (name.includes(key)) {
      return icon
    }
  }
  return categoryIcons.default
}

export function CategorySidebar() {
  const [expandedCategory, setExpandedCategory] = React.useState<string | null>(null)
  const { user } = useAuth()
  const { getFavoritesCount } = useFavorites()

  // Récupérer les catégories dynamiquement
  // Le backend filtre déjà les catégories actives, donc on fait confiance au backend
  const { data: categoriesData, isLoading } = useQuery({
    queryKey: ["categories", "sidebar"],
    queryFn: async () => {
      const response = await getAllCategories()
      if (!response.success || !response.data) {
        return []
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  // Le backend filtre déjà les catégories actives, on utilise directement les données
  // On filtre juste les sous-catégories inactives au cas où
  const categories = (categoriesData ?? []).map((cat) => ({
    ...cat,
    subCategories: (cat.subCategories || []).filter((sub) => sub.isActive !== false),
  }))

  // Récupérer les promotions publiques (pour tous types de clients) 
  // pour vérifier s'il y en a et obtenir le pourcentage max
  const { data: promotionsData } = useQuery({
    queryKey: ["promotions", "public", "sidebar"],
    queryFn: async () => {
      // Utilise l'endpoint public sans authentification pour récupérer 
      // toutes les promotions actives pour tous les types de clients
      const response = await getPromotionProducts({ perPage: 100 })
      if (!response.success || !response.data) {
        return []
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const promotions = promotionsData ?? []
  // Vérifier s'il y a des promotions actives pour tous types de clients
  const hasPromotions = promotions.length > 0
  // Calculer le pourcentage de réduction maximum disponible
  const maxDiscount = hasPromotions 
    ? Math.max(...promotions.map(p => p.discount)) 
    : 0

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId)
  }

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-1 p-4 group-data-[collapsible=icon]:p-2">
        <div className="mb-6">

        
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center px-3 py-2">
                <div className="h-4 w-4 bg-gray-200 rounded animate-pulse mr-3"></div>
                <div className="h-4 bg-gray-200 rounded flex-1 animate-pulse"></div>
                <div className="h-3 w-8 bg-gray-200 rounded animate-pulse ml-2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {/* Accueil */}
            <Link
              href="/"
              className={cn(
                "flex items-center px-3 py-2 text-sm rounded-lg transition-colors",
                "hover:bg-gray-100 text-gray-700 hover:text-gray-900 font-medium",
                "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2"
              )}
            >
              <Home className="h-4 w-4 mr-3 text-gray-500 group-data-[collapsible=icon]:mr-0" />
              <span className="flex-1 group-data-[collapsible=icon]:hidden">Accueil</span>
            </Link>

            {/* Tous les produits */}
            <Link
              href="/products"
              className={cn(
                "flex items-center px-3 py-2 text-sm rounded-lg transition-colors",
                "hover:bg-gray-100 text-gray-700 hover:text-gray-900 font-medium",
                "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2"
              )}
            >
              <Package className="h-4 w-4 mr-3 text-gray-500 group-data-[collapsible=icon]:mr-0" />
              <span className="flex-1 group-data-[collapsible=icon]:hidden">Tous les produits</span>
            </Link>

            {/* Sections utilisateur connecté */}
            {user && (
              <>
                <div className="my-3 border-t border-gray-200 group-data-[collapsible=icon]:my-2"></div>
                
                {/* Favoris */}
                <Link
                  href="/favorites"
                  className={cn(
                    "flex items-center px-3 py-2 text-sm rounded-lg transition-colors",
                    "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
                    "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2 relative"
                  )}
                >
                  <Heart className="h-4 w-4 mr-3 text-red-500 group-data-[collapsible=icon]:mr-0" />
                  <span className="flex-1 group-data-[collapsible=icon]:hidden">Mes favoris</span>
                  {getFavoritesCount() > 0 && (
                    <>
                      <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 ml-2 group-data-[collapsible=icon]:hidden">
                        {getFavoritesCount()}
                      </span>
                      <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center hidden group-data-[collapsible=icon]:flex">
                      {getFavoritesCount()}
                    </span>
                    </>
                  )}
                </Link>

                {/* Historique des commandes */}
                <Link
                  href="/mes-commandes"
                  className={cn(
                    "flex items-center px-3 py-2 text-sm rounded-lg transition-colors",
                    "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
                    "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2"
                  )}
                >
                  <ShoppingBag className="h-4 w-4 mr-3 text-blue-500 group-data-[collapsible=icon]:mr-0" />
                  <span className="flex-1 group-data-[collapsible=icon]:hidden">Mes commandes</span>
                </Link>

                <div className="my-3 border-t border-gray-200 group-data-[collapsible=icon]:my-2"></div>
              </>
            )}
                    <h2 className="text-lg font-semibold text-gray-900 mb-4 group-data-[collapsible=icon]:hidden">Catégories</h2>
            {categories.map((category) => {
              const Icon = getIconForCategory(category.name)
              const hasSubcategories = category.subCategories && category.subCategories.length > 0
              const isExpanded = expandedCategory === category.id.toString()
              
              return (
                <div key={category.id}>
                  <div className="flex items-center">
                    <Link
                      href={`/categories/${category.id}`}
                      className={cn(
                        "flex items-center flex-1 px-3 py-2 text-sm rounded-lg transition-colors",
                        "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
                        "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2"
                      )}
                      title={category.name}
                    >
                      <Icon className="h-4 w-4 mr-3 text-gray-500 group-data-[collapsible=icon]:mr-0" />
                      <span className="flex-1 group-data-[collapsible=icon]:hidden">{category.name}</span>
                    </Link>
                    
                    {hasSubcategories && (
                      <button
                        onClick={() => toggleCategory(category.id.toString())}
                        className="p-1 hover:bg-gray-100 rounded group-data-[collapsible=icon]:hidden"
                      >
                        <ChevronRight 
                          className={cn(
                            "h-4 w-4 text-gray-400 transition-transform",
                            isExpanded && "rotate-90"
                          )} 
                        />
                      </button>
                    )}
                  </div>
                  
                  {hasSubcategories && isExpanded && (
                    <div className="ml-7 mt-1 space-y-1 group-data-[collapsible=icon]:hidden">
                      {category.subCategories?.map((subcategory) => (
                        <Link
                          key={subcategory.id}
                          href={`/categories/${category.id}/subcategories/${subcategory.id}`}
                          className="flex items-center justify-between px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <span>{subcategory.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
        </div>
      </div>
    
    {/* Bottom Sections - En bas du sidebar */}
    <div className="p-4 mt-auto space-y-4 group-data-[collapsible=icon]:space-y-2">
      {/* Promotions Section - Affichée seulement s'il y a des promotions actives pour tous types de clients */}
      {hasPromotions && (
        <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-100 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center">
          <div className="flex items-center gap-2 mb-2 group-data-[collapsible=icon]:mb-0">
            <span className="text-lg group-data-[collapsible=icon]:text-xl">🔥</span>
            <h3 className="font-semibold text-orange-900 group-data-[collapsible=icon]:hidden">Offres spéciales</h3>
          </div>
          <p className="text-sm text-orange-700 mb-3 group-data-[collapsible=icon]:hidden">
            Jusqu'à -{maxDiscount}% sur une sélection de produits
          </p>
          <Link 
            href="/promotions"
            className="inline-flex items-center text-sm font-medium text-orange-600 hover:text-orange-800 transition-colors group-data-[collapsible=icon]:hidden"
            title="Promotions"
          >
            Voir les offres
            <ChevronRight className="h-3 w-3 ml-1" />
          </Link>
        </div>
      )}

      {/* Contact Section */}
      <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center">
        <div className="flex items-center gap-2 mb-2 group-data-[collapsible=icon]:mb-0">
          <span className="text-lg group-data-[collapsible=icon]:text-xl">💬</span>
          <h3 className="font-semibold text-blue-900 group-data-[collapsible=icon]:hidden">Besoin d'aide ?</h3>
        </div>
        <p className="text-sm text-blue-700 mb-3 group-data-[collapsible=icon]:hidden">
          Notre équipe est là pour vous accompagner
        </p>
        <Link 
          href="/contact"
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors group-data-[collapsible=icon]:hidden"
          title="Contact"
        >
          Nous contacter
          <ChevronRight className="h-3 w-3 ml-1" />
        </Link>
      </div>
    </div>
  </div>
  )
}

