"use client"

import { ModernLayout } from "@/components/modern-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Minus } from "lucide-react"
import Link from "next/link"
import { useCartStore } from "@/lib/stores/cart-store"
import { getImageUrl } from "@/lib/helpers"
import { useState } from "react"

// Fonction pour formater le nombre avec des espaces
const formatNumber = (value: number): string => {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

// Fonction pour convertir la valeur formatée en nombre
const parseFormattedValue = (val: string): string => {
  return val.replace(/\s/g, '')
}

export default function CartPage() {
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)

  const subtotal = getTotalPrice()
  const shipping = subtotal > 0 ? 1000 : 0
  const total = subtotal + shipping

  // État pour gérer les quantités en cours de modification
  const [editingQuantities, setEditingQuantities] = useState<Record<number, string>>({})

  const handleQuantityChange = (itemId: number, val: string) => {
    const cleanVal = parseFormattedValue(val)
    if (cleanVal === '') {
      setEditingQuantities(prev => ({ ...prev, [itemId]: '' }))
      return
    }
    let num = parseInt(cleanVal)
    if (isNaN(num)) {
      setEditingQuantities(prev => ({ ...prev, [itemId]: '' }))
      return
    }
    num = Math.max(1, Math.min(10000, num))
    setEditingQuantities(prev => ({ ...prev, [itemId]: num.toString() }))
  }

  const handleQuantityBlur = (itemId: number) => {
    const currentValue = editingQuantities[itemId]
    if (currentValue === undefined) return
    
    const cleanVal = parseFormattedValue(currentValue)
    if (cleanVal === '') {
      const item = items.find(i => i.id === itemId)
      if (item) {
        updateQuantity(itemId, item.quantity)
      }
      setEditingQuantities(prev => {
        const newState = { ...prev }
        delete newState[itemId]
        return newState
      })
      return
    }
    
    let num = parseInt(cleanVal)
    if (isNaN(num) || num < 1) {
      const item = items.find(i => i.id === itemId)
      if (item) {
        updateQuantity(itemId, item.quantity)
      }
    } else {
      updateQuantity(itemId, Math.min(10000, num))
    }
    setEditingQuantities(prev => {
      const newState = { ...prev }
      delete newState[itemId]
      return newState
    })
  }

  const handleQuantityFocus = (itemId: number, currentQuantity: number) => {
    setEditingQuantities(prev => ({ ...prev, [itemId]: currentQuantity.toString() }))
  }

  return (
    <ModernLayout>
      <div className="h-full bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="mb-8 text-3xl font-bold">Mon panier</h1>

          {items.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <p className="mb-4 text-lg text-muted-foreground">Votre panier est vide</p>
                <Button asChild>
                  <Link href="/products">Continuer mes achats</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      {items.map((item) => {
                        const imageUrl = getImageUrl(item.image)
                        const displayQuantity = editingQuantities[item.id] !== undefined 
                          ? editingQuantities[item.id] 
                          : formatNumber(item.quantity)
                        
                        return (
                          <div key={item.id}>
                            <div className="flex gap-4">
                              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border bg-muted">
                                <img
                                  src={
                                    imageUrl ||
                                    `/placeholder.svg?height=100&width=100&query=${encodeURIComponent(item.name) || "/placeholder.svg"}`
                                  }
                                  alt={item.name}
                                  className="h-full w-full object-cover"
                                />
                              </div>

                              <div className="flex flex-1 flex-col justify-between">
                                <div>
                                  <h3 className="font-semibold">{item.name}</h3>
                                  <p className="text-sm text-muted-foreground">{item.unit}</p>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Button
                                      size="icon"
                                      variant="outline"
                                      className="h-8 w-8 bg-transparent"
                                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                    >
                                      <Minus className="h-3 w-3" />
                                    </Button>
                                    <Input
                                      type="text"
                                      value={displayQuantity}
                                      onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                                      onBlur={() => handleQuantityBlur(item.id)}
                                      onFocus={() => handleQuantityFocus(item.id, item.quantity)}
                                      className="w-24 h-8 text-center text-sm font-semibold border-gray-200 focus-visible:ring-1 focus-visible:ring-primary"
                                    />
                                    <Button
                                      size="icon"
                                      variant="outline"
                                      className="h-8 w-8 bg-transparent"
                                      onClick={() => updateQuantity(item.id, Math.min(10000, item.quantity + 1))}
                                    >
                                      <Plus className="h-3 w-3" />
                                    </Button>
                                  </div>
                                  <div className="flex items-center gap-4">
                                    <p className="font-bold text-primary">
                                      {formatNumber(item.price * item.quantity)} FCFA
                                    </p>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      className="h-8 w-8 text-destructive"
                                      onClick={() => removeFromCart(item.id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {item.id !== items[items.length - 1].id && <Separator className="mt-6" />}
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-20">
                  <CardContent className="p-6">
                    <h2 className="mb-6 text-xl font-bold">Récapitulatif</h2>

                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Sous-total</span>
                        <span className="font-semibold">{formatNumber(subtotal)} FCFA</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Livraison</span>
                        <span className="font-semibold">{formatNumber(shipping)} FCFA</span>
                      </div>

                      <Separator />

                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-primary">{formatNumber(total)} FCFA</span>
                      </div>

                      <Button className="w-full" size="lg" asChild>
                        <Link href="/checkout">Passer la commande</Link>
                      </Button>

                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href="/products">Continuer mes achats</Link>
                      </Button>
                    </div>
{/* 
                    <Separator className="my-6" />

                    <div>
                      <p className="mb-2 text-sm font-semibold">Code promo</p>
                      <div className="flex gap-2">
                        <Input placeholder="Entrer le code" />
                        <Button variant="secondary">Appliquer</Button>
                      </div>
                    </div> */}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
    </div>
    </ModernLayout>
  )
}
