"use client"

import React from "react"
import { ModernLayout } from "@/components/modern-layout"
import { ModernProductGrid } from "@/components/modern-product-grid"
import { Badge } from "@/components/ui/badge"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink,
  PaginationEllipsis,
} from "@/components/ui/pagination"
import { useRouter, useSearchParams } from "next/navigation"

export default function ProductsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const searchQuery = searchParams.get("search") || ""
  const initialPage = Number(searchParams.get("page") || "1")
  const perPage = 12

  const [currentPage, setCurrentPage] = React.useState(initialPage)
  const [paginationMeta, setPaginationMeta] = React.useState<{
    currentPage: number
    lastPage: number
    total: number
    hasMorePages: boolean
  } | null>(null)

  // Générer les pages à afficher (style shadcn: 1 ... 3 4 5 ... N)
  const paginationPages = React.useMemo(() => {
    if (!paginationMeta) return []
    const total = paginationMeta.lastPage || 1
    const current = paginationMeta.currentPage || 1

    if (total <= 5) {
      return Array.from({ length: total }, (_, i) => i + 1)
    }

    const pages: (number | "dots")[] = []
    pages.push(1)

    const start = Math.max(2, current - 1)
    const end = Math.min(total - 1, current + 1)

    if (start > 2) {
      pages.push("dots")
    }

    for (let page = start; page <= end; page++) {
      pages.push(page)
    }

    if (end < total - 1) {
      pages.push("dots")
    }

    pages.push(total)
    return pages
  }, [paginationMeta])

  const handlePageChange = (page: number) => {
    if (!paginationMeta) return
    if (page < 1 || page > paginationMeta.lastPage || page === currentPage) return

    setCurrentPage(page)

    const params = new URLSearchParams(searchParams.toString())
    if (page === 1) {
      params.delete("page")
    } else {
      params.set("page", page.toString())
    }
    if (searchQuery) {
      params.set("search", searchQuery)
    }

    const query = params.toString()
    router.push(`/products${query ? `?${query}` : ""}`)
  }

  return (
    <ModernLayout>
      <div className="h-full bg-gray-50">
        {/* Header */}
        <section className="bg-transparent border-b">
          <div className="container mx-auto px-4 py-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold text-gray-900">
                  Tous nos produits
                </h1>
                <Badge className="bg-primary/10 text-primary font-light">
                  Nouveau
                </Badge>
              </div>
              {searchQuery && (
                <p className="mt-2 text-sm text-gray-500">
                  Résultats pour&nbsp;
                  <span className="font-semibold">&quot;{searchQuery}&quot;</span>
                </p>
              )}
            </div>
          </div>
        </section>
        <div className="container mx-auto px-4 py-8">
          <ModernProductGrid 
            showFilters={true} 
            title="Catalogue complet"
            searchQuery={searchQuery}
            page={currentPage}
            perPage={perPage}
            onPaginationChange={setPaginationMeta}
          />
          {/* Pagination */}
          {paginationMeta && paginationMeta.total > 0 && (
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground">
                Page {paginationMeta.currentPage} sur {paginationMeta.lastPage} — {paginationMeta.total} produit
                {paginationMeta.total > 1 ? "s" : ""}
              </p>
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      aria-disabled={paginationMeta.currentPage <= 1}
                      className={paginationMeta.currentPage <= 1 ? "pointer-events-none opacity-50" : ""}
                      onClick={(e) => {
                        e.preventDefault()
                        handlePageChange(paginationMeta.currentPage - 1)
                      }}
                    />
                  </PaginationItem>
                  {paginationPages.map((page, index) =>
                    page === "dots" ? (
                      <PaginationItem key={`dots-${index}`}>
                        <PaginationEllipsis />
                      </PaginationItem>
                    ) : (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href={`?page=${page}${searchQuery ? `&search=${encodeURIComponent(searchQuery)}` : ""}`}
                          isActive={page === paginationMeta.currentPage}
                          onClick={(e) => {
                            e.preventDefault()
                            handlePageChange(page as number)
                          }}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ),
                  )}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      aria-disabled={!paginationMeta.hasMorePages}
                      className={!paginationMeta.hasMorePages ? "pointer-events-none opacity-50" : ""}
                      onClick={(e) => {
                        e.preventDefault()
                        if (paginationMeta.hasMorePages) {
                          handlePageChange(paginationMeta.currentPage + 1)
                        }
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </div>
    </ModernLayout>
  )
}
