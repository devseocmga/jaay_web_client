"use client"

import { useAuth } from "@/lib/auth-context"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Package, Clock, CheckCircle, Truck } from "lucide-react"

const mockOrders = [
  {
    id: "CMD-001",
    date: "15 Janvier 2025",
    status: "delivered",
    total: 45000,
    items: [
      { name: "Eau Minérale Kirene - Pack 6x1.5L", quantity: 2, price: 3000 },
      { name: "Riz Basmati Premium - 5kg", quantity: 1, price: 12000 },
    ],
  },
  {
    id: "CMD-002",
    date: "10 Janvier 2025",
    status: "in-transit",
    total: 28000,
    items: [
      { name: "Huile de Tournesol - 2L", quantity: 2, price: 8000 },
      { name: "Sucre Blanc - 1kg", quantity: 3, price: 4000 },
    ],
  },
  {
    id: "CMD-003",
    date: "5 Janvier 2025",
    status: "processing",
    total: 65000,
    items: [
      { name: "Riz Parfumé Thaï - 25kg", quantity: 1, price: 35000 },
      { name: "Huile d'Arachide - 5L", quantity: 2, price: 15000 },
    ],
  },
]

const statusConfig = {
  processing: { label: "En traitement", icon: Clock, color: "bg-yellow-500" },
  "in-transit": { label: "En livraison", icon: Truck, color: "bg-blue-500" },
  delivered: { label: "Livrée", icon: CheckCircle, color: "bg-green-500" },
}

export default function OrdersPage() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="container mx-auto flex min-h-screen items-center justify-center px-4">
        <p>Chargement...</p>
      </div>
    )
  }

  if (!user) {
    redirect("/")
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mes commandes</h1>
          <p className="mt-2 text-muted-foreground">Suivez l'état de vos commandes et consultez l'historique</p>
        </div>

        <div className="space-y-6">
          {mockOrders.map((order) => {
            const StatusIcon = statusConfig[order.status].icon
            return (
              <Card key={order.id} className="overflow-hidden">
                <CardHeader className="border-b bg-muted/30">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle className="text-lg">Commande {order.id}</CardTitle>
                      <CardDescription className="mt-1">Passée le {order.date}</CardDescription>
                    </div>
                    <Badge className={`${statusConfig[order.status].color} w-fit`}>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {statusConfig[order.status].label}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-start justify-between border-b pb-3 last:border-0">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">Quantité: {item.quantity}</p>
                        </div>
                        <p className="font-medium">{item.price.toLocaleString()} FCFA</p>
                      </div>
                    ))}
                    <div className="flex items-center justify-between border-t pt-4">
                      <p className="text-lg font-bold">Total</p>
                      <p className="text-lg font-bold text-primary">{order.total.toLocaleString()} FCFA</p>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent" asChild>
                      <Link href={`/account/orders/${order.id}`}>Voir les détails</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {mockOrders.length === 0 && (
          <Card className="p-12 text-center">
            <Package className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Aucune commande</h3>
            <p className="mt-2 text-sm text-muted-foreground">Vous n'avez pas encore passé de commande</p>
            <Button className="mt-6" asChild>
              <Link href="/products">Découvrir nos produits</Link>
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}
