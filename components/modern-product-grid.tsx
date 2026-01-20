'use client'

import React, { useState } from 'react'
import { ShoppingCart, Filter, Grid3x3, List, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useQuery } from '@tanstack/react-query'
import { getPopularProducts, getProducts, Product } from '@/lib/actions/products-action'
import { getImageUrl, formatPriceToXOF } from '@/lib/helpers'
import { useFavorites } from "@/lib/favorites-context"
import { ProductCard as GlobalProductCard } from "@/components/product-card"

interface ModernProductGridProps {
  showFilters?: boolean
  title?: string
  usePopular?: boolean
  categoryId?: string
  subCategoryId?: string
  searchQuery?: string
  page?: number
  perPage?: number
  onPaginationChange?: (meta: { currentPage: number; lastPage: number; total: number; hasMorePages: boolean }) => void
}

export function ModernProductGrid({ 
  showFilters = true, 
  title = "Nos produits",
  usePopular = false,
  categoryId,
  subCategoryId,
  searchQuery,
  page = 1,
  perPage = 12,
  onPaginationChange
}: ModernProductGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('popular')
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

  // Récupérer les données dynamiquement
  const { data: productsResponse, isLoading } = useQuery({
    queryKey: usePopular 
      ? ["products", "popular"] 
      : ["products", "all", categoryId, subCategoryId, searchQuery, sortBy, page, perPage],
    queryFn: async () => {
      if (usePopular) {
        const response = await getPopularProducts({ perPage: 6 })
        if (!response.success || !response.data) {
          throw new Error(response.message || "Erreur lors de la récupération des produits populaires")
        }
        return { data: response.data, meta: null }
      } else {
        const response = await getProducts({ 
          categoryId,
          subCategoryId,
          search: searchQuery,
          page,
          perPage
        })
        if (!response.success || !response.data) {
          throw new Error(response.message || "Erreur lors de la récupération des produits")
        }
        return { data: response.data.data, meta: response.data.meta }
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    placeholderData: (previousData) => previousData,
  })

  const products = productsResponse?.data ?? []
  const meta = productsResponse?.meta

  // Notifier le parent des changements de pagination
  React.useEffect(() => {
    if (meta && onPaginationChange) {
      onPaginationChange({
        currentPage: meta.currentPage,
        lastPage: meta.lastPage,
        total: meta.total,
        hasMorePages: meta.hasMorePages,
      })
    }
  }, [meta, onPaginationChange])

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        {showFilters && (
          <div className="flex justify-between items-center">
            <div>
              <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-32 mt-2 animate-pulse"></div>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <Card key={i} className="overflow-hidden border-0 shadow-sm">
              <div className="aspect-[4/5] bg-gray-200 animate-pulse"></div>
              <CardContent className="p-3 space-y-1.5">
                <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  // Empty state
  if (!isLoading && products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <ShoppingCart className="h-16 w-16 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit trouvé</h3>
        <p className="text-gray-500">Essayez de modifier vos critères de recherche.</p>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      {showFilters && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          {/* <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <p className="text-gray-600 mt-1">{products.length} produits trouvés</p>
          </div> */}

          {/* <div className="flex items-center gap-3"> */}
            {/* Sort Dropdown */}
            {/* <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Trier par
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSortBy('popular')}>
                  Popularité
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-low')}>
                  Prix croissant
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-high')}>
                  Prix décroissant
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('rating')}>
                  Mieux notés
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('newest')}>
                  Plus récents
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}

            {/* View Mode Toggle */}
            {/* <div className="flex items-center border rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="h-8 w-8 p-0"
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="h-8 w-8 p-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div> */}
          {/* </div> */}
        </div>
      )}

      {/* Products Grid */}
      <div className={cn(
        "grid gap-3 sm:gap-4",
        viewMode === 'grid' 
          ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6" 
          : "grid-cols-1"
      )}>
        {products.map((product) => (
          <GlobalProductCard 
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

      {/* Load More */}
      {products.length >= 12 && (
        <div className="flex justify-center pt-8">
          <Button variant="outline" size="lg">
            Voir plus de produits
          </Button>
        </div>
      )}
    </div>
  )
}