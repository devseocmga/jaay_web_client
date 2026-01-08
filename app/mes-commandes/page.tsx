"use client"

import { ModernLayout } from "@/components/modern-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Package, Truck, Clock, CheckCircle, XCircle, ShoppingBag, Eye } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useQuery } from "@tanstack/react-query"
import { getCustomerOrders } from "@/lib/actions/orders-action"
import { formatPriceToXOF, getImageUrl } from "@/lib/helpers"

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

export default function OrdersPage() {
  const { user } = useAuth()

  const { data: ordersData, isLoading } = useQuery({
    queryKey: ["orders", "customer"],
    queryFn: async () => {
      const response = await getCustomerOrders()
      if (!response.success || !response.data) {
        return []
      }
      return response.data
    },
    enabled: !!user,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })

  const orders = ordersData ?? []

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

  return (
    <ModernLayout>
      <div className="min-h-screen bg-gray-50">
        <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes commandes</h1>
            <p className="text-gray-600">Retrouvez l'historique de toutes vos commandes</p>
          </div>

          {isLoading ? (
            <div className="grid gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="animate-pulse space-y-4">
                      <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                      <div className="h-20 bg-gray-200 rounded"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
                <p className="mb-2 text-lg font-semibold">Aucune commande pour le moment</p>
                <p className="mb-6 text-sm text-muted-foreground">
                  Commencez vos achats dès maintenant !
                </p>
                <Button asChild>
                  <Link href="/">Découvrir nos produits</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3">
              {orders.map((order) => {
                const StatusIcon = statusConfig[order.status]?.icon || Package
                const statusColor = statusConfig[order.status]?.color || "bg-gray-100 text-gray-800"
                const statusLabel = statusConfig[order.status]?.label || order.status
                const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0)

                return (
                  <Card key={order.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="px-4">
                      <div className="flex items-center gap-4">
                        {/* Aperçu des images produits */}
                        <div className="flex -space-x-2">
                          {order.items.slice(0, 3).map((item, idx) => (
                            <div 
                              key={idx}
                              className="relative w-12 h-12 rounded-lg overflow-hidden bg-white border-2 border-white shadow-sm flex-shrink-0"
                            >
                              <img
                                src={getImageUrl(item.product.imgUrl) || `/placeholder.svg?height=48&width=48&query=${encodeURIComponent(item.product.name)}`}
                                alt={item.product.name}
                                className="w-full h-full object-contain p-0.5"
                              />
                            </div>
                          ))}
                          {order.items.length > 3 && (
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 border-2 border-white shadow-sm flex items-center justify-center">
                              <span className="text-xs font-bold text-gray-600">+{order.items.length - 3}</span>
                            </div>
                          )}
                        </div>

                        {/* Informations principales */}
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <CardTitle className="text-base font-bold text-gray-900">
                              Commande #{order.orderNumber}
                            </CardTitle>
                            <Badge className={`${statusColor} border px-2 py-0.5 gap-1 text-[10px]`}>
                              <StatusIcon className="h-3 w-3" />
                            {statusLabel}
                          </Badge>
                            <Badge variant="outline" className="px-2 py-0.5 text-[10px]">
                            {order.deliveryMode === 'DELIVERY' ? (
                              <>
                                  <Truck className="h-2.5 w-2.5 mr-0.5" />
                                Livraison
                              </>
                            ) : (
                              <>
                                  <Package className="h-2.5 w-2.5 mr-0.5" />
                                Retrait
                              </>
                            )}
                          </Badge>
                        </div>
                          <div className="flex items-center gap-3 text-xs text-gray-600">
                            <span>
                              {new Date(order.date || order.createdAt || new Date()).toLocaleDateString('fr-FR', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                            <span>•</span>
                            <span>{totalItems} {totalItems > 1 ? 'articles' : 'article'}</span>
                            </div>
                        </div>

                        {/* Total et action */}
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-[10px] text-gray-500 mb-0.5">Total</p>
                            <p className="text-lg font-bold text-primary">
                              {formatPriceToXOF(order.total)}
                            </p>
                          </div>
                          <Button variant="outline" size="sm" className="h-8 px-3 text-xs" asChild>
                              <Link href={`/mes-commandes/${order.id}`}>
                              <Eye className="h-3.5 w-3.5 mr-1.5" />
                                Détails
                              </Link>
                            </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </main>
      </div>
    </ModernLayout>
  )
}

