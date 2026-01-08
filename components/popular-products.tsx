"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ShoppingCart, Star } from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getPopularProducts } from "@/lib/actions/products-action"
import { useFavorites } from "@/lib/favorites-context"
import { ProductCard } from "@/components/product-card"

export function PopularProducts() {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["products", "popular"],
    queryFn: async () => {
      const response = await getPopularProducts({ perPage: 6 })
      if (!response.success || !response.data) {
        throw new Error(response.message || "Erreur lors de la récupération des produits populaires")
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const products = productsData ?? []

  // Ne pas afficher la section s'il n'y a pas de produits et que ce n'est pas en chargement
  if (!isLoading && products.length === 0) {
    return null
  }

  if (isLoading) {
  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Produits populaires</h2>
            <p className="mt-1 text-muted-foreground">Les produits les plus vendus ce mois-ci</p>
          </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden border-border/50">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <div className="inline-block mb-2 px-3 py-1 bg-accent/10 rounded-full">
              <span className="text-xs font-semibold text-accent">⭐ Tendances</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Produits populaires
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Les produits les plus vendus ce mois-ci</p>
          </div>
          {products.length > 0 && (
          <Button variant="outline" asChild className="hidden sm:flex border-2 hover:bg-primary hover:text-primary-foreground transition-all">
            <Link href="/products">Voir tout</Link>
          </Button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {products.map((product) => (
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
          ))}
        </div>

        <Button variant="outline" asChild className="mt-8 w-full sm:hidden bg-transparent">
          <Link href="/products">Voir tous les produits</Link>
        </Button>
      </div>
    </section>
  )
}
