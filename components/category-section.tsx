"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import { getAllCategories } from "@/lib/actions/categories-action"
import { getImageUrl } from "@/lib/helpers"

export function CategorySection() {
  const { data: categoriesData, isLoading, error } = useQuery({
    queryKey: ["categories", "home"],
    queryFn: async () => {
      const response = await getAllCategories()
      if (!response.success || !response.data) {
        console.error('Erreur getAllCategories:', response)
        throw new Error(response.message || "Erreur lors de la récupération des catégories")
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  })

  const categories = categoriesData ?? []

  if (isLoading) {
    return (
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex items-end justify-between">
            <div className="text-left">
              <h2 className="mb-2 text-balance text-3xl font-bold tracking-tight md:text-4xl">Nos catégories</h2>
              <p className="text-pretty text-base text-muted-foreground md:text-lg">
                Explorez nos rayons pour vos courses quotidiennes
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/5] rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex items-end justify-between">
          <div className="text-left">
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl text-gray-900">
              Nos rayons
            </h2>
            <p className="text-sm text-gray-500 md:text-base max-w-xl">
              Tout ce dont vous avez besoin pour vos courses quotidiennes, soigneusement sélectionné.
            </p>
          </div>
          {categories.length > 0 && (
          <Link
            href="/products"
            className="group hidden md:flex items-center gap-2 font-bold text-sm text-primary hover:text-primary/80 transition-all"
          >
            Découvrir tout
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          )}
        </div>

        {error && (
          <div className="text-center py-12">
            <p className="text-destructive mb-2">Erreur lors du chargement des catégories</p>
          </div>
        )}
        {!error && categories.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {categories.slice(0, 12).map((category) => {
                const imageUrl = getImageUrl(category.imgUrl)
                return (
                  <Link
                    key={category.id}
                    href={`/categories/${category.id}`}
                    className="group flex flex-col items-center text-center gap-3"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-full bg-gray-50 border border-gray-100 transition-all duration-500 group-hover:shadow-xl group-hover:border-primary/20 group-hover:-translate-y-1">
                      <img
                        src={imageUrl || "/placeholder.svg"}
                        alt={category.name}
                        className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-xs md:text-sm font-bold text-gray-800 group-hover:text-primary transition-colors">{category.name}</h3>
                  </Link>
                )
              })}
            </div>

            <Link
              href="/products"
              className="mt-10 flex items-center justify-center gap-2 font-bold text-sm text-primary md:hidden"
            >
              Tous les rayons
              <ArrowRight className="h-4 w-4" />
            </Link>
          </>
        )}
      </div>
    </section>
  )
}
