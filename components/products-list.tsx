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
import { useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { ProductCard } from "@/components/product-card"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

interface ProductsListProps {
  initialPage?: number
  initialPerPage?: number
}

export function ProductsList({ initialPage = 1, initialPerPage = 12 }: ProductsListProps) {
  const { addToFavorites, isFavorite, removeFromFavorites } = useFavorites()
  const searchParams = useSearchParams()

  const page = useMemo(() => {
    const pageFromUrl = searchParams.get('page')
    return pageFromUrl ? parseInt(pageFromUrl, 10) : initialPage
  }, [searchParams, initialPage])

  const perPage = useMemo(() => {
    const perPageFromUrl = searchParams.get('perPage')
    return perPageFromUrl ? parseInt(perPageFromUrl, 10) : initialPerPage
  }, [searchParams, initialPerPage])

  const search = useMemo(() => {
    return searchParams.get('search') || ''
  }, [searchParams])

  const categoryId = useMemo(() => {
    return searchParams.get('categoryId') || undefined
  }, [searchParams])

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["products", "list", page, perPage, search, categoryId],
    queryFn: async () => {
      const params: {
        page?: number
        perPage?: number
        search?: string
        categoryId?: string
      } = {
        page,
        perPage,
      }

      if (search) {
        params.search = search
      }
      if (categoryId) {
        params.categoryId = categoryId
      }

      const response = await getProducts(params)
      if (!response.success || !response.data) {
        throw new Error(response.message || "Erreur lors de la récupération des produits")
      }
      return response.data
    },
    staleTime: 60 * 1000, // 1 minute
  })

  const products = productsData?.data ?? []
  const paginationMeta = productsData?.meta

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
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(perPage)].map((_, i) => (
          <Card key={i} className="overflow-hidden border">
            <CardContent className="p-0">
              <div className="aspect-square bg-muted animate-pulse" />
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-3 p-4">
              <div className="w-full space-y-2">
                <div className="h-4 bg-muted rounded animate-pulse" />
                <div className="h-6 bg-muted rounded animate-pulse" />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Aucun produit trouvé.</p>
      </div>
    )
  }

  return (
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

      {paginationMeta && paginationMeta.lastPage > 1 && (
        <div className="mt-8">
          <Pagination>
            <PaginationContent>
              {page > 1 && (
                <PaginationItem>
                  <PaginationPrevious href={`?page=${page - 1}${search ? `&search=${search}` : ''}${categoryId ? `&categoryId=${categoryId}` : ''}`} />
                </PaginationItem>
              )}
              {Array.from({ length: Math.min(5, paginationMeta.lastPage) }, (_, i) => {
                let pageNum: number
                if (paginationMeta.lastPage <= 5) {
                  pageNum = i + 1
                } else if (page <= 3) {
                  pageNum = i + 1
                } else if (page >= paginationMeta.lastPage - 2) {
                  pageNum = paginationMeta.lastPage - 4 + i
                } else {
                  pageNum = page - 2 + i
                }
                return (
                  <PaginationItem key={pageNum}>
                    <PaginationLink
                      href={`?page=${pageNum}${search ? `&search=${search}` : ''}${categoryId ? `&categoryId=${categoryId}` : ''}`}
                      isActive={pageNum === page}
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                )
              })}
              {page < paginationMeta.lastPage && (
                <PaginationItem>
                  <PaginationNext href={`?page=${page + 1}${search ? `&search=${search}` : ''}${categoryId ? `&categoryId=${categoryId}` : ''}`} />
                </PaginationItem>
              )}
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </>
  )
}


