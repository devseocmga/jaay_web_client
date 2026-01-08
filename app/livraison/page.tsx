import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Truck, Package, CheckCircle, MapPin } from "lucide-react"

export default function LivraisonPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">Livraison & Retours</h1>
            <p className="text-pretty text-lg text-muted-foreground">
              Tout ce qu'il faut savoir sur nos services de livraison
            </p>
          </div>

          <div className="mx-auto max-w-4xl space-y-12">
            {/* Delivery Process */}
            <section>
              <h2 className="mb-6 text-2xl font-bold">Comment fonctionne la livraison ?</h2>
              <div className="grid gap-6 md:grid-cols-4">
                <Card>
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 font-semibold">1. Commande</h3>
                    <p className="text-sm text-muted-foreground">Passez votre commande en ligne</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 font-semibold">2. Préparation</h3>
                    <p className="text-sm text-muted-foreground">Nous préparons votre colis avec soin</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Truck className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 font-semibold">3. Expédition</h3>
                    <p className="text-sm text-muted-foreground">Votre commande est en route</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 font-semibold">4. Réception</h3>
                    <p className="text-sm text-muted-foreground">Livraison à votre domicile</p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Delivery Times */}
            <section>
              <h2 className="mb-6 text-2xl font-bold">Délais de livraison</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between border-b pb-4">
                      <div>
                        <h3 className="font-semibold">Grandes villes (Douala, Yaoundé)</h3>
                        <p className="text-sm text-muted-foreground">Zone urbaine</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">24-48h</p>
                      </div>
                    </div>
                    <div className="flex justify-between border-b pb-4">
                      <div>
                        <h3 className="font-semibold">Autres villes principales</h3>
                        <p className="text-sm text-muted-foreground">Villes secondaires</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">2-4 jours</p>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold">Zones rurales</h3>
                        <p className="text-sm text-muted-foreground">Localités éloignées</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">3-5 jours</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Delivery Costs */}
            <section>
              <h2 className="mb-6 text-2xl font-bold">Frais de livraison</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between border-b pb-4">
                      <div>
                        <h3 className="font-semibold">Commandes de 30,000 FCFA et plus</h3>
                        <p className="text-sm text-muted-foreground">Livraison offerte dans tout le pays</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-accent">Gratuit</p>
                      </div>
                    </div>
                    <div className="flex justify-between border-b pb-4">
                      <div>
                        <h3 className="font-semibold">Grandes villes</h3>
                        <p className="text-sm text-muted-foreground">Douala, Yaoundé</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">1,500 FCFA</p>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold">Autres zones</h3>
                        <p className="text-sm text-muted-foreground">Selon la localisation</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">2,000-3,500 FCFA</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Returns */}
            <section>
              <h2 className="mb-6 text-2xl font-bold">Politique de retour</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      Les produits alimentaires ne peuvent être retournés sauf dans les cas suivants :
                    </p>
                    <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                      <li>Produit défectueux ou endommagé à la réception</li>
                      <li>Erreur de livraison (produit différent de la commande)</li>
                      <li>Date de péremption dépassée ou proche</li>
                      <li>Emballage ouvert ou altéré</li>
                    </ul>
                    <p className="text-muted-foreground">
                      Pour tout problème, contactez-nous sous 24h après réception de votre commande. Nous procéderons à
                      un remboursement complet ou un échange selon votre préférence.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
