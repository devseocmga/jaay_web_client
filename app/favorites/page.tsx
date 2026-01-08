"use client"

import { ModernLayout } from "@/components/modern-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"
import Link from "next/link"
import { useFavorites } from "@/lib/favorites-context"
import { useAuth } from "@/lib/auth-context"
import { ProductCard } from "@/components/product-card"

export default function FavoritesPage() {
  const { favorites, removeFromFavorites } = useFavorites()
  const { user } = useAuth()

  if (!user) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
        <main className="py-12">
          <div className="container mx-auto px-4">
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <p className="mb-4 text-lg text-muted-foreground">Veuillez vous connecter pour voir vos favoris</p>
                <Button asChild>
                  <Link href="/">Retour à l'accueil</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      </ModernLayout>
    )
  }

  return (
    <ModernLayout>
      <div className="min-h-screen bg-gray-50">
      <main className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="mb-8 text-3xl font-bold">Mes favoris</h1>

          {favorites.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Heart className="mb-4 h-16 w-16 text-muted-foreground" />
                <p className="mb-2 text-lg font-semibold">Aucun favori pour le moment</p>
                <p className="mb-6 text-sm text-muted-foreground">
                  Ajoutez des produits à vos favoris pour les retrouver facilement
                </p>
                <Button asChild>
                  <Link href="/products">Découvrir nos produits</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {favorites.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{
                            id: product.id,
                            name: product.name,
                            price: product.price,
                    imgUrl: product.image,
                    categoryProduct: {
                      name: product.category
                    }
                  }}
                  isFavorite={true}
                  onToggleFavorite={() => removeFromFavorites(product.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
    </ModernLayout>
  )
}
