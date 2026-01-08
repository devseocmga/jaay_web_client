"use client"

import { ModernLayout } from "@/components/modern-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Heart, Star, Truck, Shield, RefreshCcw, Loader2, Plus, Minus } from "lucide-react"
import { useCartStore } from "@/lib/stores/cart-store"
import { useFavorites } from "@/lib/favorites-context"
import { useRecentlyViewed } from "@/lib/recently-viewed-context"
import { SimilarProducts } from "@/components/similar-products"
import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { useParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { getProduct } from "@/lib/actions/products-action"
import { getImageUrl, formatPriceToXOF } from "@/lib/helpers"
import { toast } from "sonner"
import Link from "next/link"

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params?.id ? parseInt(params.id as string) : null
  const [quantity, setQuantity] = useState(1)
  
  const addToCart = useCartStore((state) => state.addToCart)
  const { addToFavorites, isFavorite, removeFromFavorites } = useFavorites()
  const { addToRecentlyViewed } = useRecentlyViewed()

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", productId],
    queryFn: async () => {
      if (!productId) return null
      const response = await getProduct(productId)
      if (!response.success || !response.data) {
        throw new Error(response.message || "Produit non trouvé")
      }
      return response.data
    },
    enabled: !!productId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  // Ajouter au récemment consultés quand le produit est chargé (sans useEffect)
  useMemo(() => {
    if (product) {
    addToRecentlyViewed({
      id: product.id,
      name: product.name,
      price: product.price,
        image: product.imgUrl || "/placeholder.svg",
        unit: "",
        category: product.categoryProduct?.name || "",
    })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id])

  const handleQuantityChange = (val: string) => {
    let num = parseInt(val) || 1
    num = Math.max(1, Math.min(9999, num))
    setQuantity(num)
  }

  const handleAddToCart = () => {
    if (!product) return
    
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.imgUrl || "/placeholder.svg",
      unit: "",
      category: product.categoryProduct?.name || "",
    }, quantity)
    toast.success(`${quantity} × ${product.name} ajouté${quantity > 1 ? 's' : ''} au panier !`)
    setQuantity(1)
  }

  const handleToggleFavorite = () => {
    if (!product) return
    
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id)
      toast.success("Retiré des favoris")
    } else {
      addToFavorites({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.imgUrl || "/placeholder.svg",
        unit: "",
        category: product.categoryProduct?.name || "",
      })
      toast.success("Ajouté aux favoris")
    }
  }

  if (!productId) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
          <main className="py-12">
            <div className="container mx-auto px-4">
              <div className="text-center">
                <p className="text-muted-foreground">ID de produit invalide</p>
                <Button asChild className="mt-4">
                  <Link href="/">Retour à l'accueil</Link>
                </Button>
              </div>
            </div>
          </main>
        </div>
      </ModernLayout>
    )
  }

  if (isLoading) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
          <main className="py-12">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-muted-foreground">Chargement du produit...</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </ModernLayout>
    )
  }

  if (error || !product) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
          <main className="py-12">
            <div className="container mx-auto px-4">
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  {error instanceof Error ? error.message : "Produit non trouvé"}
                </p>
                <Button asChild>
                  <Link href="/">Retour à l'accueil</Link>
                </Button>
              </div>
            </div>
          </main>
        </div>
      </ModernLayout>
    )
  }

  const imageUrl = getImageUrl(product.imgUrl)
  const categoryName = product.categoryProduct?.name || "Produit"

  return (
    <ModernLayout>
      <div className="min-h-screen bg-gray-50">
      <main>
        <div className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-square overflow-hidden rounded-2xl border-2 bg-muted">
                <img
                  src={imageUrl || `/placeholder.svg?height=800&width=800&query=${encodeURIComponent(product.name)}`}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col">
                <div className="mb-4">
                  <p className="mb-2 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    {categoryName}
                  </p>
                  <h1 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">{product.name}</h1>
                </div>

                <div className="mb-6 flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-primary">{formatPriceToXOF(product.price)}</span>
                </div>

                {product.description && (
                <p className="mb-6 text-pretty text-muted-foreground">{product.description}</p>
                )}

                <div className="mb-6">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-green-600">En stock</span> - Livraison rapide
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {/* Sélecteur de quantité */}
                  <div className="flex items-center h-12 border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50/50">
                    <button 
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="h-full px-4 hover:bg-gray-100 text-gray-600 transition-colors border-r border-gray-200"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <Input
                      type="number"
                      value={quantity}
                      min={1}
                      max={9999}
                      onChange={(e) => handleQuantityChange(e.target.value)}
                      className="h-full border-0 bg-transparent text-center text-base font-bold focus-visible:ring-0 p-0 w-20"
                    />
                    <button 
                      onClick={() => setQuantity(prev => Math.min(9999, prev + 1))}
                      className="h-full px-4 hover:bg-gray-100 text-gray-600 transition-colors border-l border-gray-200"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
                    <ShoppingCart className="h-5 w-5" />
                    Ajouter au panier
                  </Button>
                  <Button size="lg" variant="outline" onClick={handleToggleFavorite}>
                    <Heart className={`h-5 w-5 ${isFavorite(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                </div>

                <Separator className="my-8" />

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <Truck className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-semibold">Livraison rapide</p>
                      <p className="text-xs text-muted-foreground">Sous 24-48h</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-semibold">Paiement sécurisé</p>
                      <p className="text-xs text-muted-foreground">100% sécurisé</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <RefreshCcw className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-semibold">Retours faciles</p>
                      <p className="text-xs text-muted-foreground">14 jours</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

          {product.categoryProductId && (
            <SimilarProducts currentProductId={product.id} categoryId={product.categoryProductId} />
          )}
      </main>
    </div>
    </ModernLayout>
  )
}
