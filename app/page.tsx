'use client'

import { ModernLayout } from "@/components/modern-layout"
import { PromoBanner } from "@/components/promo-banner"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Star, 
  Shield, 
  Truck, 
  Headphones,
  ArrowRight,
  Percent,
  Package,
  TrendingUp
} from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getAllCategories } from "@/lib/actions/categories-action"
import { getPopularProducts } from "@/lib/actions/products-action"
import { getImageUrl } from "@/lib/helpers"
import { useFavorites } from "@/lib/favorites-context"


export default function HomePage() {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

  // Récupérer les catégories dynamiquement
  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories", "homepage"],
    queryFn: async () => {
      const response = await getAllCategories()
      if (!response.success || !response.data) {
        return []
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  // Récupérer les produits les plus vendus
  const { data: popularProductsData, isLoading: popularProductsLoading } = useQuery({
    queryKey: ["products", "popular", "homepage"],
    queryFn: async () => {
      const response = await getPopularProducts({ perPage: 6 })
      if (!response.success || !response.data) {
        return []
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const categories = categoriesData ?? []
  const popularProducts = popularProductsData ?? []
  return (
    <ModernLayout>
      <div className="h-full bg-gray-50">
          <div className="container mx-auto px-2 py-2 space-y-2">
            {/* Categories Preview */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              {/* <h2 className="text-2xl font-bold">Catégories</h2> */}
              {/* <Button variant="ghost" asChild>
                <Link href="/categories">
                  Voir tout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button> */}
            </div>
            
            {/* Loading State */}
            {categoriesLoading && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {Array.from({ length: 6 }).map((_, i) => (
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
            {!categoriesLoading && categories.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {categories.slice(0, 6).map((category) => {
                  const imageUrl = getImageUrl(category.imgUrl) 
                  
                  return (
                    <Link
                      key={category.id}
                      href={`/categories/${category.id}`}
                      className="group"
                    >
                      <Card className="hover:shadow-md transition-all duration-200 border-0 shadow-sm h-full">
                        <CardContent className="p-3 text-center space-y-1.5">
                          <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-transparent border-b border-gray-200 group-hover:border-primary/20 transition-colors">
                            <img
                              src={imageUrl || "/placeholder.svg"} 
                              alt={category.name}
                              className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <h3 className="group-hover:text-primary transition-colors hover:text-xl transition-all duration-600 font-medium text-gray-900">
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
            {!categoriesLoading && categories.length === 0 && (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">Aucune catégorie disponible pour le moment.</p>
              </div>
            )}
          </section>

          {/* Produits les plus vendus */}
          {/* <section className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Produits les plus vendus</h2>
              </div>
              <Button variant="ghost" asChild>
                <Link href="/products">
                  Voir tout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div> */}

            {/* Loading State */}
            {/* {popularProductsLoading && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="w-full aspect-square rounded-lg bg-gray-200 animate-pulse mb-3"></div>
                      <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3 animate-pulse"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )} */}

            {/* Products Grid */}
            {/* {!popularProductsLoading && popularProducts.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {popularProducts.map((product) => (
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
            )} */}

            {/* Empty State */}
            {/* {!popularProductsLoading && popularProducts.length === 0 && (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">Aucun produit disponible pour le moment.</p>
              </div>
            )}
          </section> */}

          {/* Promotions Banner - Dynamique */}
          {/* <PromoBanner /> */}

            {/* Features Cards */}
            {/* <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Livraison rapide</h3>
                <p className="text-sm text-muted-foreground">
                  Livraison gratuite à Dakar en 24h
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Paiement sécurisé</h3>
                <p className="text-sm text-muted-foreground">
                  Transactions 100% sécurisées
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Support 24/7</h3>
                <p className="text-sm text-muted-foreground">
                  Assistance client disponible
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="font-semibold mb-2">Qualité garantie</h3>
                <p className="text-sm text-muted-foreground">
                  Produits authentiques certifiés
                </p>
              </CardContent>
            </Card>
          </section> */}
        </div>
      </div>
    </ModernLayout>
  )
}