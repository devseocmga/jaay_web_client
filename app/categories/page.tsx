'use client'

import { ModernLayout } from "@/components/modern-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Package } from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getAllCategories } from "@/lib/actions/categories-action"
import { getImageUrl } from "@/lib/helpers"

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
      <div className="h-full bg-gray-50">
        {/* Header */}
        <section className="bg-transparent border-b">
          <div className="container mx-auto px-4 py-2">
            <div className="max-w-3xl">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Toutes nos catégories
              </h1>
              <p className="text-gray-600">
                Explorez notre large gamme de produits organisés par catégories
              </p>
            </div>
          </div>
        </section>
        <div className="container mx-auto px-4 py-2">
          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="border-0 shadow-sm">
                  <CardContent className="p-3 text-center">
                    <div className="w-full aspect-[4/3] rounded-lg bg-gray-200 animate-pulse mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto animate-pulse"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          {/* Categories Grid */}
          {!isLoading && categories.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {categories.map((category) => {
                const imageUrl = getImageUrl(category.imgUrl)
                
                return (
                  <Link
                    key={category.id}
                    href={`/categories/${category.id}`}
                    className="group"
                  >
                    <Card className="hover:shadow-md transition-all duration-200 border-0 shadow-sm h-full">
                      <CardContent className="p-3 text-center space-y-1.5">
                        <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-transparent border border-gray-100 group-hover:border-primary/20 transition-colors">
                          <img
                            src={imageUrl || "/placeholder.svg"}
                            alt={category.name}
                            className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <h3 className="font-light group-hover:text-primary transition-colors text-lg">
                          {category.name}
                        </h3>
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
        </div>
      </div>
    </ModernLayout>
  )
}
