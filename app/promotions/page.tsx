"use client"

import { Header } from "@/components/header"
import { CategorySidebar } from "@/components/category-sidebar"
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Heart, ShoppingCart, Tag } from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getPromotionProducts } from "@/lib/actions/products-action"
import { getImageUrl, formatPriceToXOF } from "@/lib/helpers"
import { useCartStore } from "@/lib/stores/cart-store"
import { useFavorites } from "@/lib/favorites-context"
import { useState } from "react"

export default function PromotionsPage() {
  const addToCart = useCartStore((state) => state.addToCart)
  const { addToFavorites, isFavorite, removeFromFavorites } = useFavorites()
  const [quantities, setQuantities] = useState<Record<number, number>>({})

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["products", "promotions"],
    queryFn: async () => {
      const response = await getPromotionProducts({ perPage: 50 })
      if (!response.success || !response.data) {
        throw new Error(response.message || "Erreur lors de la récupération des produits en promotion")
      }
      return response.data
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  })

  const products = productsData ?? []

  const handleAddToCart = (product: typeof products[0]) => {
    const quantity = quantities[product.id] || 1
    addToCart({
      id: product.id,
      name: product.name,
      price: product.discountedPrice, // Prix avec réduction
      image: product.imgUrl || "/placeholder.svg",
      unit: "",
      category: product.categoryProduct?.name || "",
    }, quantity)
    setQuantities(prev => ({ ...prev, [product.id]: 1 }))
  }

  const handleQuantityChange = (productId: number, value: string) => {
    const numValue = parseInt(value) || 1
    const quantity = Math.max(1, numValue)
    setQuantities(prev => ({ ...prev, [productId]: quantity }))
  }

  const handleToggleFavorite = (product: typeof products[0]) => {
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id)
    } else {
      addToFavorites({
        id: product.id,
        name: product.name,
        price: product.discountedPrice,
        image: product.imgUrl || "/placeholder.svg",
        unit: "",
        category: product.categoryProduct?.name || "",
      })
    }
  }

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarContent>
          <CategorySidebar />
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <Header />
        <section className="relative overflow-hidden border-b bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="container relative z-10 mx-auto px-4 text-center">
            <Badge className="mb-6 gap-2 bg-destructive px-6 py-2 text-base font-bold shadow-lg">
              <Tag className="h-5 w-5" />
              Offres spéciales
            </Badge>
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-6xl">
              Promotions exceptionnelles
            </h1>
            <p className="text-pretty text-lg text-muted-foreground md:text-xl">
              Profitez de nos meilleures offres sur une sélection de produits alimentaires
            </p>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(38,56,125,0.1),transparent)]" />
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            {isLoading ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {[...Array(8)].map((_, i) => (
                  <Card key={i} className="overflow-hidden border-2">
                    <CardContent className="p-0">
                      <div className="aspect-square bg-muted animate-pulse" />
                    </CardContent>
                    <CardFooter className="flex flex-col items-start gap-4 p-5">
                      <div className="w-full space-y-2">
                        <div className="h-4 bg-muted rounded animate-pulse" />
                        <div className="h-6 bg-muted rounded animate-pulse" />
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Aucune promotion disponible pour le moment.</p>
                <Button asChild>
                  <Link href="/products">Voir tous les produits</Link>
                </Button>
              </div>
            ) : (
              <>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                      {products.length} produit{products.length > 1 ? 's' : ''} en promotion
                </p>
                <p className="text-xs text-muted-foreground">Offres valables jusqu'à épuisement des stocks</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {products.map((product) => {
                    const imageUrl = getImageUrl(product.imgUrl)
                    const isFavoriteProduct = isFavorite(product.id)

                    return (
                <Card
                  key={product.id}
                  className="group overflow-hidden border-2 transition-all duration-300 hover:border-primary/50 hover:shadow-xl"
                >
                  <CardContent className="p-0">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                            <Link href={`/products/${product.id}`}>
                      <img
                                src={imageUrl || `/placeholder.svg?height=400&width=400&query=${encodeURIComponent(product.name)}`}
                        alt={product.name}
                        className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                      />
                            </Link>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="absolute right-3 top-3 h-10 w-10 rounded-full opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100"
                              onClick={() => handleToggleFavorite(product)}
                      >
                              <Heart className={`h-5 w-5 ${isFavoriteProduct ? "fill-red-500 text-red-500" : ""}`} />
                        <span className="sr-only">Ajouter aux favoris</span>
                      </Button>
                      <Badge variant="destructive" className="absolute left-3 top-3 font-bold shadow-lg">
                              -{product.discount}%
                      </Badge>
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-4 p-5">
                    <div className="w-full">
                      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                              {product.categoryProduct?.name || "Catégorie"}
                      </p>
                            <Link href={`/products/${product.id}`}>
                              <h3 className="mb-1 text-balance text-lg font-semibold leading-tight hover:text-primary transition-colors">
                                {product.name}
                              </h3>
                            </Link>
                            <p className="text-xs text-accent font-semibold">{product.promoName}</p>
                    </div>
                    <div className="flex w-full items-baseline gap-2">
                            <span className="text-2xl font-bold text-primary">{formatPriceToXOF(product.discountedPrice)}</span>
                      <span className="text-sm text-muted-foreground line-through">
                              {formatPriceToXOF(product.originalPrice)}
                      </span>
                    </div>
                    <div className="w-full rounded-lg bg-accent/20 px-3 py-2 text-center">
                      <p className="text-sm font-semibold text-accent-foreground">
                              Économisez {formatPriceToXOF(product.originalPrice - product.discountedPrice)}
                      </p>
                    </div>
                          <div className="flex w-full gap-2">
                            <div className="flex items-center gap-1 px-2 py-1 bg-muted/50 rounded-lg border border-border/50">
                              <Input
                                type="number"
                                min="1"
                                value={quantities[product.id] || 1}
                                onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                                className="w-14 h-8 text-center text-xs font-semibold border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                                onClick={(e) => e.stopPropagation()}
                              />
                            </div>
                            <Button 
                              className="flex-1 gap-2 shadow-sm" 
                              size="lg"
                              onClick={() => handleAddToCart(product)}
                            >
                      <ShoppingCart className="h-4 w-4" />
                              Ajouter
                    </Button>
                          </div>
                  </CardFooter>
                </Card>
                    )
                  })}
            </div>
              </>
            )}
          </div>
        </section>
      </SidebarInset>
    </SidebarProvider>
  )
}
