import { ModernLayout } from "@/components/modern-layout"
import { ModernProductGrid } from "@/components/modern-product-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { getCategory } from "@/lib/actions/categories-action"
import { notFound } from "next/navigation"

interface CategoryPageProps {
  params: Promise<{ id: string }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { id } = await params
  const categoryId = parseInt(id)
  
  if (isNaN(categoryId)) {
    notFound()
  }

  // Récupérer les informations de la catégorie
  const categoryResponse = await getCategory(categoryId)
  
  if (!categoryResponse.success || !categoryResponse.data) {
    notFound()
  }

  const category = categoryResponse.data

  return (
    <ModernLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-white border-b">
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
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  {category.name}
                </h1>
                <Badge className="bg-primary/10 text-primary">
                  Catégorie
                </Badge>
              </div>
              <p className="text-gray-600">
                Découvrez tous nos produits dans la catégorie {category.name}
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          <ModernProductGrid 
            showFilters={true} 
            title={`Produits - ${category.name}`}
            categoryId={categoryId.toString()}
          />
        </div>
      </div>
    </ModernLayout>
  )
}