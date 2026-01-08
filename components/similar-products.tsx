"use client"

import { useQuery } from "@tanstack/react-query"
import { getProducts, type Product } from "@/lib/actions/products-action"
import { useFavorites } from "@/lib/favorites-context"
import { ProductCard } from "@/components/product-card"
import { Loader2 } from "lucide-react"

interface SimilarProductsProps {
  currentProductId: number
  categoryId: number
}

export function SimilarProducts({ currentProductId, categoryId }: SimilarProductsProps) {
  const { addToFavorites, isFavorite, removeFromFavorites } = useFavorites()

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["products", "similar", categoryId, currentProductId],
    queryFn: async () => {
      const response = await getProducts({ 
        categoryId: categoryId.toString(), 
        perPage: 6 
      })
      if (!response.success || !response.data) {
        throw new Error(response.message || "Erreur lors de la récupération des produits similaires")
      }
      // Exclure le produit actuel et limiter à 6 produits
      return response.data.data.filter((p: Product) => p.id !== currentProductId).slice(0, 6)
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const similarProducts = productsData || []

  if (isLoading) {
    return (
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight">Produits similaires</h2>
            <p className="mt-1 text-muted-foreground">Découvrez d'autres produits qui pourraient vous intéresser</p>
          </div>
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    )
  }

  if (similarProducts.length === 0) {
    return null
  }

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Produits similaires</h2>
          <p className="mt-1 text-muted-foreground">Découvrez d'autres produits qui pourraient vous intéresser</p>
        </div>

        <div className="grid gap-3 sm:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {similarProducts.map((product: Product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              isFavorite={isFavorite(product.id)}
              onToggleFavorite={(p) => {
                if (isFavorite(p.id)) {
                  removeFromFavorites(p.id)
                } else {
                  addToFavorites({
                    id: p.id,
                    name: p.name,
                    price: p.price,
                    image: p.imgUrl || "/placeholder.svg",
                    unit: "",
                    category: p.categoryProduct?.name || "",
                  })
                }
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
