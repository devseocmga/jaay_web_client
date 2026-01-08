"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ModernLayout } from "@/components/modern-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Loader2, ShoppingCart, AlertCircle } from "lucide-react"
import { useCartStore } from "@/lib/stores/cart-store"
import { useAuth } from "@/lib/auth-context"
import { createOrder } from "@/lib/actions/orders-action"
import { toast } from "sonner"
import Link from "next/link"
import { AuthDialog } from "@/components/auth-dialog"
// @ts-ignore - canvas-confetti n'a pas de types officiels
import confetti from "canvas-confetti"

export default function CheckoutPage() {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()
  const items = useCartStore((state) => state.items)
  const getTotalPrice = useCartStore((state) => state.getTotalPrice)
  const clearCart = useCartStore((state) => state.clearCart)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)
  const [deliveryMode, setDeliveryMode] = useState<'DELIVERY' | 'PICKUP'>('DELIVERY')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: ''
  })

  const subtotal = getTotalPrice()
  const shipping = deliveryMode === 'DELIVERY' ? 1000 : 0
  const total = subtotal + shipping

  // Rediriger si le panier est vide
  useEffect(() => {
    if (!authLoading && items.length === 0) {
      router.push('/cart')
    }
  }, [items.length, authLoading, router])

  // Pré-remplir le formulaire avec les données de l'utilisateur
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstname || '',
        lastName: user.lastname || '',
        phone: user.phone || '',
        email: user.email || '',
        address: ''
      })
      // Fermer le dialog de connexion une fois l'utilisateur connecté
      setIsAuthDialogOpen(false)
    }
  }, [user])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Vérifier si l'utilisateur est connecté
    if (!user) {
      toast.error('Veuillez vous connecter pour finaliser votre commande')
      // Ouvrir le dialog de connexion
      setIsAuthDialogOpen(true)
      return
    }

    // Validation du formulaire
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email) {
      toast.error('Veuillez remplir tous les champs requis')
      return
    }

    // Validation de l'adresse si livraison à domicile
    if (deliveryMode === 'DELIVERY' && !formData.address.trim()) {
      toast.error('Veuillez renseigner votre adresse de livraison')
      return
    }

    setIsSubmitting(true)

    try {
      // Préparer les données de la commande
      // Le customerId n'est plus nécessaire car le backend utilise le customer authentifié
      const orderData = {
        type: false, // Commande normale (pas audio)
        deliveryMode,
        items: items.map(item => ({
          productId: item.id,
          quantity: item.quantity
        }))
      }

      // Créer la commande
      const response = await createOrder(orderData)

      if (response.success && response.data) {
        // Lancer l'effet confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#1a2b5a', '#10b981', '#3b82f6', '#f59e0b', '#ef4444']
        })
        
        // Lancer une deuxième salve après un court délai
        setTimeout(() => {
          confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#1a2b5a', '#10b981', '#3b82f6']
          })
        }, 250)
        
        setTimeout(() => {
          confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#1a2b5a', '#10b981', '#3b82f6']
          })
        }, 400)
        
        toast.success('Commande créée avec succès!')
        
        // Vider le panier
        clearCart()
        
        // Rediriger vers la page de confirmation ou de commandes après un court délai pour voir le confetti
        setTimeout(() => {
          if (response.data?.id) {
            router.push(`/mes-commandes/${response.data.id}`)
          } else {
            router.push('/mes-commandes')
          }
        }, 1500)
      } else {
        toast.error(response.message || 'Erreur lors de la création de la commande')
      }
    } catch (error: any) {
      console.error('Erreur lors de la création de la commande:', error)
      toast.error('Une erreur est survenue lors de la création de la commande')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Afficher un loader pendant le chargement de l'authentification
  if (authLoading) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </ModernLayout>
    )
  }

  // Si l'utilisateur n'est pas connecté
  if (!user) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
          <main className="py-12">
            <div className="container mx-auto px-4">
              <Card className="max-w-md mx-auto">
                <CardContent className="flex flex-col items-center justify-center py-16 space-y-4">
                  <AlertCircle className="h-16 w-16 text-yellow-500" />
                  <h2 className="text-2xl font-bold text-center">Connexion requise</h2>
                  <p className="text-center text-muted-foreground">
                    Vous devez être connecté pour finaliser votre commande
                  </p>
                  <div className="flex gap-4 w-full">
                    <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} initialView="login">
                      <Button className="flex-1" onClick={() => setIsAuthDialogOpen(true)}>
                        Se connecter
                      </Button>
                    </AuthDialog>
                    <Button asChild variant="outline" className="flex-1">
                      <Link href="/cart">Retour au panier</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </ModernLayout>
    )
  }

  // Si le panier est vide
  if (items.length === 0) {
    return (
      <ModernLayout>
        <div className="min-h-screen bg-gray-50">
          <main className="py-12">
            <div className="container mx-auto px-4">
              <Card className="max-w-md mx-auto">
                <CardContent className="flex flex-col items-center justify-center py-16 space-y-4">
                  <ShoppingCart className="h-16 w-16 text-muted-foreground" />
                  <h2 className="text-2xl font-bold text-center">Panier vide</h2>
                  <p className="text-center text-muted-foreground">
                    Votre panier est vide. Ajoutez des produits avant de passer commande.
                  </p>
                  <Button asChild>
                    <Link href="/products">Découvrir nos produits</Link>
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
          <h1 className="mb-8 text-3xl font-bold">Finaliser la commande</h1>

            <form onSubmit={handleSubmit}>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Checkout Form */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Delivery Mode */}
                <Card>
                  <CardHeader>
                      <CardTitle>Mode de livraison</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <RadioGroup value={deliveryMode} onValueChange={(value) => setDeliveryMode(value as 'DELIVERY' | 'PICKUP')}>
                        <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                          <RadioGroupItem value="DELIVERY" id="delivery" />
                          <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                            <div>
                              <p className="font-semibold">Livraison à domicile</p>
                              <p className="text-sm text-muted-foreground">Inclus des frais de livraison</p>
                      </div>
                          </Label>
                      </div>
                        <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                          <RadioGroupItem value="PICKUP" id="pickup" />
                          <Label htmlFor="pickup" className="flex-1 cursor-pointer">
                            <div>
                              <p className="font-semibold">Retrait en magasin</p>
                              <p className="text-sm text-muted-foreground">Gratuit</p>
                    </div>
                          </Label>
                        </div>
                      </RadioGroup>

                      {/* Champ d'adresse conditionnel pour livraison à domicile */}
                      {deliveryMode === 'DELIVERY' && (
                        <div className="space-y-2 pt-4 border-t">
                          <Label htmlFor="address">Adresse de livraison *</Label>
                          <Input 
                            id="address" 
                            name="address"
                            placeholder="Veuillez renseigner votre adresse complète" 
                            value={formData.address}
                            onChange={handleInputChange}
                            required={deliveryMode === 'DELIVERY'}
                          />
                          <p className="text-xs text-muted-foreground">
                            Précisez votre quartier, rue, et points de repère
                          </p>
                        </div>
                      )}
                  </CardContent>
                  </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Résumé de la commande</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                      {/* Liste des produits */}
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.name} x {item.quantity}
                            </span>
                            <span className="font-semibold">
                              {(item.price * item.quantity).toLocaleString()} FCFA
                            </span>
                          </div>
                        ))}
                      </div>

                      <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sous-total</span>
                          <span className="font-semibold">{subtotal.toLocaleString()} FCFA</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Livraison</span>
                          <span className="font-semibold">{shipping.toLocaleString()} FCFA</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                        <span className="text-primary">{total.toLocaleString()} FCFA</span>
                  </div>

                      <Button 
                        type="submit" 
                        className="w-full" 
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Traitement en cours...
                          </>
                        ) : (
                          'Confirmer la commande'
                        )}
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    En passant commande, vous acceptez nos conditions générales de vente
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
            </form>
        </div>
      </main>
    </div>
    </ModernLayout>
  )
}
