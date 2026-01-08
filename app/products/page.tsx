import { ModernLayout } from "@/components/modern-layout"
import { ModernProductGrid } from "@/components/modern-product-grid"
import { Badge } from "@/components/ui/badge"

export default function ProductsPage() {
  return (
    <ModernLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <section className="bg-white border-b">
          <div className="container mx-auto px-4 py-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  Tous nos produits
                </h1>
                <Badge className="bg-primary/10 text-primary">
                  Nouveau
                </Badge>
              </div>
              <p className="text-gray-600">
                Découvrez notre collection complète de produits de qualité
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          <ModernProductGrid 
            showFilters={true} 
            title="Catalogue complet"
          />
        </div>
      </div>
    </ModernLayout>
  )
}