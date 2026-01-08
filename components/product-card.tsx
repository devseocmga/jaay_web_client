"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Heart, Plus, Eye, Minus } from "lucide-react"
import Link from "next/link"
import { getImageUrl, formatPriceToXOF } from "@/lib/helpers"
import { useState } from "react"
import { useCartStore } from "@/lib/stores/cart-store"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

interface ProductPromo {
  id: number
  promotion?: {
    id: number
    name: string
    discount: number
    startDate: string
    endDate: string
    isActive: boolean
    customerTypeId: number | null
  }
}

interface Product {
  id: number
  name: string
  price: number
  imgUrl?: string | null
  isActive?: boolean
  description?: string | null
  stock?: number
  categoryProduct?: {
    name: string
  }
  productPromos?: ProductPromo[]
  [key: string]: any
}

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (product: Product) => void
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  const [quantity, setQuantity] = useState(1)
  const addToCart = useCartStore((state) => state.addToCart)
  const imageUrl = getImageUrl(product.imgUrl)

  // Vérifier si le produit a une promotion active
  const activePromo = product.productPromos?.find((promo) => {
    if (!promo.promotion || !promo.promotion.isActive) return false
    const now = new Date()
    const startDate = new Date(promo.promotion.startDate)
    const endDate = new Date(promo.promotion.endDate)
    return now >= startDate && now <= endDate
  })

  const promoDiscount = activePromo?.promotion?.discount || 0
  const originalPrice = product.price
  const discountedPrice = activePromo
    ? Math.round(originalPrice * (1 - promoDiscount / 100))
    : originalPrice
  const finalPrice = discountedPrice

  const handleQuantityChange = (val: string) => {
    let num = parseInt(val) || 1
    num = Math.max(1, Math.min(9999, num))
    setQuantity(num)
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: finalPrice, // Utiliser le prix avec promotion si applicable
      image: product.imgUrl || "/placeholder.svg",
      unit: "",
      category: product.categoryProduct?.name || "",
    }, quantity)
    toast.success(`${quantity} × ${product.name} ajouté${quantity > 1 ? 's' : ''} au panier !`)
    setQuantity(1)
  }

  return (
    <div className="group relative bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full overflow-hidden">
      {/* Zone Image */}
      <div className="relative h-40 w-full bg-[#f9fafb] overflow-hidden group/image">
        {/* Badge Promotion */}
        {activePromo && promoDiscount > 0 && (
          <div className="absolute top-3 left-3 z-20">
            <Badge className="bg-red-500 text-white border-none shadow-lg text-[10px] font-black px-2.5 py-1 rounded-full">
              -{promoDiscount}%
            </Badge>
          </div>
        )}
        
        {/* Badge Catégorie */}
        {product.categoryProduct?.name && (
          <div className={cn(
            "absolute z-20",
            activePromo ? "top-3 left-[52px]" : "top-3 left-3"
          )}>
            <Badge className="bg-white/90 backdrop-blur-md text-gray-900 border-none shadow-sm text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              {product.categoryProduct.name}
            </Badge>
          </div>
        )}

        <Link href={`/products/${product.id}`} className="w-full h-full flex items-center justify-center p-4">
          <img
            src={imageUrl || `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(product.name)}`}
            alt={product.name}
            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover/image:scale-110"
          />
          </Link>
          
        {/* Actions Rapides */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 z-20">
          <button
            onClick={(e) => {
              e.preventDefault()
              onToggleFavorite(product)
            }}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
          >
            <Heart className={cn("h-4 w-4", isFavorite ? "fill-red-500 text-red-500" : "text-gray-600")} />
          </button>
          <Link
            href={`/products/${product.id}`}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
          >
              <Eye className="h-4 w-4 text-gray-600" />
            </Link>
        </div>
        </div>

      {/* Contenu */}
      <div className="flex flex-col flex-1 p-4">
        <div className="flex-1">
          {/* Header avec Prix en haut */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex flex-col gap-0.5">
              {activePromo && promoDiscount > 0 ? (
                <>
                  <span className="text-lg font-black text-red-500 tracking-tight">
                    {formatPriceToXOF(finalPrice)}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    {formatPriceToXOF(originalPrice)}
                  </span>
                </>
              ) : (
                <span className="text-lg font-black text-[#1a2b5a] tracking-tight">
                  {formatPriceToXOF(originalPrice)}
                </span>
              )}
            </div>
            {product.stock && product.stock > 0 && (
              <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 uppercase">
                <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
                Stock
              </span>
            )}
        </div>
          
          <Link href={`/products/${product.id}`}>
            <h3 className="text-[15px] font-bold text-gray-900 line-clamp-1 hover:text-[#1a2b5a] transition-colors mb-1">
              {product.name}
            </h3>
          </Link>

          {product.description && (
            <p className="text-[11px] text-gray-500 line-clamp-2 leading-snug mb-3">
              {product.description}
            </p>
          )}
        </div>

        {/* Footer avec saisie de quantité et bouton ajouter */}
        <div className="mt-auto pt-3 border-t border-gray-50 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {/* Sélecteur de quantité */}
            <div className="flex items-center h-9 border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50 flex-1">
              <button 
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="h-full px-2 hover:bg-gray-100 text-gray-500 transition-colors border-r border-gray-100"
              >
                <Minus className="h-3 w-3" />
              </button>
                <Input
                    type="number"
                    value={quantity}
                max={9999}
                    onChange={(e) => handleQuantityChange(e.target.value)}
                className="h-full border-0 bg-transparent text-center text-[12px] font-bold focus-visible:ring-0 p-0 w-full"
              />
              <button 
                onClick={() => setQuantity(prev => Math.min(9999, prev + 1))}
                className="h-full px-2 hover:bg-gray-100 text-gray-500 transition-colors border-l border-gray-100"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
            
            <Button
                onClick={(e) => {
                    e.preventDefault()
                handleAddToCart()
                }}
              size="sm"
              className="bg-[#1a2b5a] hover:bg-[#2a3b6a] text-white h-9 px-4 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5 shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="font-bold text-[11px]">Ajouter</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

