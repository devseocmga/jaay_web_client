"use client"

import { ModernLayout } from "@/components/modern-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Package, Truck, Clock, CheckCircle, XCircle, ArrowLeft, MapPin, Phone, User } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useQuery } from "@tanstack/react-query"
import { getOrderById } from "@/lib/actions/orders-action"
import { formatPriceToXOF, getImageUrl } from "@/lib/helpers"
import { useParams } from "next/navigation"

const statusConfig = {
  pending: {
    label: "En attente",
    icon: Clock,
    color: "bg-yellow-100 text-yellow-800 border-yellow-200"
  },
  processing: {
    label: "En traitement",
    icon: Package,
    color: "bg-blue-100 text-blue-800 border-blue-200"
  },
  shipped: {
    label: "En livraison",
    icon: Truck,
    color: "bg-purple-100 text-purple-800 border-purple-200"
  },
  delivered: {
    label: "Livrée",
    icon: CheckCircle,
    color: "bg-green-100 text-green-800 border-green-200"
  },
  cancelled: {
    label: "Annulée",
    icon: XCircle,
    color: "bg-red-100 text-red-800 border-red-200"
  }
}

export default function OrderDetailPage() {
  const params = useParams()
  const orderId = params?.id as string
  const { user } = useAuth()

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      const response = await getOrderById(orderId)
      if (!response.success || !response.data) {
        return null
      }
      return response.data
    },
    enabled: !!user && !!orderId,
    staleTime: 2 * 60 * 1000,
  })

  if (!user) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
          <main className="py-12">
            <div className="container mx-auto px-4">
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <Package className="h-16 w-16 text-muted-foreground mb-4" />
                  <p className="mb-4 text-lg text-muted-foreground">
                    Veuillez vous connecter pour voir vos commandes
                  </p>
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

  if (isLoading) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
          <main className="py-12">
            <div className="container mx-auto px-4 max-w-5xl">
              <div className="animate-pulse space-y-6">
                <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-40 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </ModernLayout>
    )
  }

  if (!order) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
        <main className="py-12">
          <div className="container mx-auto px-4">
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Package className="h-16 w-16 text-muted-foreground mb-4" />
                <p className="mb-4 text-lg text-muted-foreground">
                  Commande introuvable
                </p>
                <Button asChild>
                  <Link href="/mes-commandes">Retour aux commandes</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
          </main>
        </div>
      </ModernLayout>
    )
  }

  const StatusIcon = statusConfig[order.status]?.icon || Package
  const statusColor = statusConfig[order.status]?.color || "bg-gray-100 text-gray-800"
  const statusLabel = statusConfig[order.status]?.label || order.status

  return (
    <ModernLayout>
      <div className="min-h-screen bg-gray-50">
        <main className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* En-tête avec retour */}
          <div className="mb-8">
            <Button variant="ghost" asChild className="mb-4">
              <Link href="/mes-commandes">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux commandes
              </Link>
            </Button>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Commande #{order.orderNumber}
                </h1>
                <p className="text-gray-600">
                  Passée le {new Date(order.date).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              <Badge className={`${statusColor} border px-4 py-2 gap-2 text-base`}>
                <StatusIcon className="h-5 w-5" />
                {statusLabel}
              </Badge>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Colonne principale - Produits */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Produits commandés</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 p-4 rounded-lg bg-gray-50"
                      >
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white border flex-shrink-0">
                          <img
                            src={getImageUrl(item.product.imgUrl) || `/placeholder.svg?height=80&width=80&query=${encodeURIComponent(item.product.name)}`}
                            alt={item.product.name}
                            className="w-full h-full object-contain p-1"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {item.product.name}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {item.product.categoryProduct?.name || 'Non catégorisé'}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Quantité: {item.quantity}
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-bold text-lg text-gray-900">
                            {formatPriceToXOF(item.amount)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Colonne latérale - Résumé et infos */}
            <div className="space-y-6">
              {/* Résumé de la commande */}
              <Card>
                <CardHeader>
                  <CardTitle>Résumé</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Sous-total</span>
                      <span className="font-medium">{formatPriceToXOF(order.total)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Livraison</span>
                      <span className="font-medium">
                        {order.deliveryMode === 'DELIVERY' ? 'Inclus' : 'Retrait'}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="font-semibold text-lg">Total</span>
                      <span className="font-bold text-xl text-primary">
                        {formatPriceToXOF(order.total)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Informations client */}
              <Card>
                <CardHeader>
                  <CardTitle>Informations client</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <User className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-gray-600">Nom</p>
                        <p className="font-medium text-gray-900">{order.customer}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-gray-600">Contact</p>
                        <p className="font-medium text-gray-900">{order.email}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Mode de livraison */}
              <Card>
                <CardHeader>
                  <CardTitle>Livraison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3 text-sm">
                    {order.deliveryMode === 'DELIVERY' ? (
                      <>
                        <Truck className="h-5 w-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-900 mb-1">Livraison à domicile</p>
                          <p className="text-gray-600">
                            Votre commande sera livrée à l'adresse indiquée
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-900 mb-1">Retrait en magasin</p>
                          <p className="text-gray-600">
                            À retirer à notre point de vente
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        </main>
      </div>
    </ModernLayout>
  )
}

