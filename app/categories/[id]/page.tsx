"use client"

import { ModernLayout } from "@/components/modern-layout"
import { ModernProductGrid } from "@/components/modern-product-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { getCategory } from "@/lib/actions/categories-action"
import { use } from "react"
import { cn } from "@/lib/utils"

interface CategoryPageProps {
  params: Promise<{ id: string }>
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { id } = use(params)
  const categoryId = parseInt(id)
  const searchParams = useSearchParams()
  const selectedSubCategoryId = searchParams.get("subcategory")

  const { data: categoryResponse, isLoading } = useQuery({
    queryKey: ["category", categoryId],
    queryFn: async () => {
      if (isNaN(categoryId)) {
        throw new Error("ID de catégorie invalide")
      }
      return await getCategory(categoryId)
    },
    staleTime: 5 * 60 * 1000,
  })

  if (isLoading) {
    return (
      <ModernLayout>
        <div className="h-full bg-gray-50">
          <div className="container mx-auto px-4 py-8">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </ModernLayout>
    )
  }

  if (!categoryResponse?.success || !categoryResponse.data) {
    return (
      <ModernLayout>
        <div className="h-full bg-gray-50">
          <div className="container mx-auto px-4 py-8">
            <p className="text-gray-500">Catégorie non trouvée</p>
          </div>
        </div>
      </ModernLayout>
    )
  }

  const category = categoryResponse.data

  return (
    <ModernLayout>
      <div className="h-full bg-gray-50">
        {/* Header */}
        <section className="bg-transparent border-b">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-4 mb-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/categories" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Retour aux catégories
                </Link>
              </Button>
            </div>
            
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <Badge className="bg-primary/10 text-primary font-light">
                  {category.name} 
                </Badge> |

                {category.subCategories && category.subCategories.length > 0 && (
                  <>
                    <span className="text-gray-700 font-light text-sm">
                      Sous-catégories :
                    </span>

                    {/* Bouton "Toutes" */}
                    <Link
                      href={`/categories/${categoryId}`}
                      className={cn(
                        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                        !selectedSubCategoryId
                          ? "border-primary bg-primary text-white"
                          : "border-gray-300 bg-white text-gray-700 hover:border-primary hover:text-primary"
                      )}
                    >
                      Toutes
                    </Link>
                    
                    {/* Sous-catégories */}
                    {category.subCategories.map((sub) => {
                      const isSelected = selectedSubCategoryId === sub.id.toString()
                      return (
                        <Link
                          key={sub.id}
                          href={`/categories/${categoryId}?subcategory=${sub.id}`}
                          className={cn(
                            "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                            isSelected
                              ? "border-primary bg-primary text-white"
                              : "border-primary/20 bg-primary/5 text-primary hover:border-primary hover:bg-primary/10"
                          )}
                        >
                          {sub.name}
                        </Link>
                      )
                    })}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto">
          <ModernProductGrid 
            showFilters={true} 
            title={`Produits - ${category.name}`}
            categoryId={categoryId.toString()}
            subCategoryId={selectedSubCategoryId || undefined}
          />
        </div>
      </div>
    </ModernLayout>
  )
}
