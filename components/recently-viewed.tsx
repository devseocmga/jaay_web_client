"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Clock } from "lucide-react"
import Link from "next/link"
import { useRecentlyViewed } from "@/lib/recently-viewed-context"
import { ProductCard } from "@/components/product-card"
import { useFavorites } from "@/lib/favorites-context"

export function RecentlyViewed() {
  const { getRecentlyViewed } = useRecentlyViewed()
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

  const products = getRecentlyViewed(6)

  if (products.length === 0) {
    return null
  }

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center gap-3">
          <Clock className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold tracking-tight">Récemment consultés</h2>
        </div>

        <div className="grid gap-3 sm:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {products.map((p) => {
            const product = {
                id: p.id,
                name: p.name,
                price: p.price,
                imgUrl: p.image,
                categoryProduct: { name: p.category || "" }
            };
            
            return (
                <ProductCard 
                    key={product.id} 
                    product={product} 
                    isFavorite={isFavorite(product.id)}
                    onToggleFavorite={() => {
                        if (isFavorite(product.id)) {
                            removeFromFavorites(product.id)
                        } else {
                            addToFavorites({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                                image: product.imgUrl || "/placeholder.svg",
                                unit: "",
                                category: product.categoryProduct?.name || "",
                      })
                        }
                    }}
                />
            )
          })}
        </div>
      </div>
    </section>
  )
}
