'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Heart, 
  ShoppingCart, 
  Eye, 
  Star,
  Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviewCount: number
  discount?: number
  isNew?: boolean
  isFavorite?: boolean
  category: string
}

interface ModernProductCardProps {
  product: Product
  className?: string
}

export function ModernProductCard({ product, className }: ModernProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(product.isFavorite || false)
  const [isHovered, setIsHovered] = useState(false)

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : product.discount

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    // Add to cart logic here
    console.log('Added to cart:', product.id)
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsFavorite(!isFavorite)
    // Update favorite status in backend
  }

  return (
    <Card 
      className={cn(
        "group overflow-hidden product-card-hover border-0 shadow-sm hover:shadow-xl",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.id}`}>
        <CardContent className="p-0">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.isNew && (
                <Badge className="bg-green-500 hover:bg-green-600">
                  Nouveau
                </Badge>
              )}
              {discountPercentage && (
                <Badge className="bg-red-500 hover:bg-red-600">
                  -{discountPercentage}%
                </Badge>
              )}
            </div>

            {/* Action Buttons */}
            <div className={cn(
              "absolute top-2 right-2 flex flex-col gap-2 transition-opacity duration-300",
              isHovered ? "opacity-100" : "opacity-0"
            )}>
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 rounded-full shadow-md"
                onClick={handleToggleFavorite}
              >
                <Heart 
                  className={cn(
                    "h-4 w-4",
                    isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
                  )} 
                />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 rounded-full shadow-md"
                asChild
              >
                <Link href={`/products/${product.id}`}>
                  <Eye className="h-4 w-4 text-gray-600" />
                </Link>
              </Button>
            </div>

            {/* Quick Add to Cart */}
            <div className={cn(
              "absolute bottom-2 left-2 right-2 transition-all duration-300",
              isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            )}>
              <Button
                onClick={handleAddToCart}
                className="w-full rounded-full shadow-md"
                size="sm"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Ajouter au panier
              </Button>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            {/* Category */}
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
              {product.category}
            </p>

            {/* Product Name */}
            <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-3 w-3",
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-primary">
                {product.price.toLocaleString('fr-FR')} FCFA
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {product.originalPrice.toLocaleString('fr-FR')} FCFA
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
