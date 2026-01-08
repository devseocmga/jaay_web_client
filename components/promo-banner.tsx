"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Gift, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getPromotionProducts } from "@/lib/actions/products-action"

export function PromoBanner() {
  // Récupérer les produits en promotion pour calculer le pourcentage max et la date de fin
  const { data: promotionsData, isLoading } = useQuery({
    queryKey: ["promotions", "banner"],
    queryFn: async () => {
      const response = await getPromotionProducts({ perPage: 100 })
      if (!response.success || !response.data) {
        return []
      }
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const promotions = promotionsData ?? []

  // Si pas de promotions ou en chargement, ne rien afficher
  if (isLoading || promotions.length === 0) {
    return null
  }

  // Trouver la promotion avec le pourcentage de réduction maximum
  const promoWithMaxDiscount = promotions.reduce((max, promo) => 
    promo.discount > max.discount ? promo : max
  )

  // Utiliser le pourcentage maximum et la date de fin de cette promotion
  const maxDiscount = promoWithMaxDiscount.discount
  
  // Récupérer la date de fin de la promotion avec le pourcentage maximum
  const endDate = new Date(promoWithMaxDiscount.promoEndDate)
  
  // Formater la date en français
  const formattedDate = endDate.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <section className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl p-8 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Gift className="h-8 w-8" />
          <Badge className="bg-white text-red-500 font-bold px-3 py-1">
            OFFRE LIMITÉE
          </Badge>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Jusqu'à -{maxDiscount}% sur une sélection de produits
        </h2>
        <p className="mb-6 opacity-90">
          Profitez de nos meilleures offres avant qu'il ne soit trop tard !
        </p>
        <div className="flex items-center justify-center gap-2 mb-6">
          <Clock className="h-4 w-4" />
          <span className="text-sm font-medium">
            Offre valable jusqu'au {formattedDate}
          </span>
        </div>
        <Button size="lg" variant="secondary" asChild>
          <Link href="/promotions">
            Voir toutes les promotions
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

