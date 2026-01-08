"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Heart, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getProducts } from "@/lib/actions/products-action"
import { getImageUrl, formatPriceToXOF } from "@/lib/helpers"
import { useFavorites } from "@/lib/favorites-context"
import { ProductCard } from "@/components/product-card"

export function ProductGrid() {
  const addToCart = useCartStore((state) => state.addToCart)
  const { addToFavorites, isFavorite, removeFromFavorites } = useFavorites()
  const [quantities, setQuantities] = useState<Record<number, number>>({})

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["products", "home"],
    queryFn: async () => {
      const response = await getProducts({ page: 1, perPage: 8 })
      if (!response.success || !response.data) {
        throw new Error(response.message || "Erreur lors de la récupération des produits")
      }
      return response.data
    },
    staleTime: 60 * 1000, // 1 minute
  })

  const products = productsData?.data ?? []

  const handleAddToCart = (product: (typeof products)[0], quantity: number = 1) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.imgUrl || "/placeholder.svg",
      unit: "", // À adapter selon votre structure
      category: product.categoryProduct?.name || "",
    }, quantity)
    // Réinitialiser la quantité après l'ajout
    setQuantities(prev => ({ ...prev, [product.id]: 1 }))
  }

  const handleQuantityChange = (productId: number, value: string) => {
    const numValue = parseInt(value) || 1
    const quantity = Math.max(1, numValue) // Minimum 1, pas de maximum
    setQuantities(prev => ({ ...prev, [productId]: quantity }))
  }

  const handleToggleFavorite = (product: (typeof products)[0]) => {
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
  }

  if (isLoading) {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-balance text-3xl font-bold tracking-tight md:text-4xl">Nos produits essentiels</h2>
          <p className="text-pretty text-base text-muted-foreground md:text-lg">
            Des produits alimentaires de qualité à prix abordables
          </p>
        </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="overflow-hidden border">
              <CardContent className="p-0">
                  <div className="aspect-square bg-muted animate-pulse" />
              </CardContent>
                <CardFooter className="flex flex-col items-start gap-2 p-3">
                  <div className="w-full space-y-1.5">
                    <div className="h-3 bg-muted rounded animate-pulse" />
                    <div className="h-5 bg-muted rounded animate-pulse" />
                </div>
              </CardFooter>
            </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background avec effet moderne */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container relative mx-auto px-4">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 mb-5 px-5 py-2 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sélection du jour
            </span>
          </div>
          <h2 className="mb-4 text-balance text-5xl font-black tracking-tight md:text-6xl">
            <span className="bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
              Nos produits
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent via-accent/80 to-primary bg-clip-text text-transparent">
              essentiels
            </span>
          </h2>
          <p className="text-pretty text-lg text-muted-foreground md:text-xl max-w-3xl mx-auto leading-relaxed">
            Découvrez notre sélection premium de produits alimentaires. Qualité garantie, prix imbattables.
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucun produit disponible pour le moment.</p>
          </div>
        ) : (
          <>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={isFavorite(product.id)}
                  onToggleFavorite={handleToggleFavorite as any}
                />
          ))}
        </div>

        <div className="mt-12 text-center">
              <Button size="lg" variant="outline" className="border-2 bg-transparent" asChild>
                <Link href="/products">Voir tous les produits</Link>
          </Button>
        </div>
          </>
        )}
      </div>
    </section>
  )
}
