import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, CreditCard, Banknote, Shield } from "lucide-react"

export default function PaiementPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">Modes de paiement</h1>
            <p className="text-pretty text-lg text-muted-foreground">
              Payez en toute sécurité avec la méthode de votre choix
            </p>
          </div>

          <div className="mx-auto max-w-4xl space-y-12">
            {/* Payment Methods */}
            <section className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardContent className="p-8">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Smartphone className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Mobile Money</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Payez facilement avec MTN Mobile Money ou Orange Money
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Paiement instantané
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Sécurisé et pratique
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Aucuns frais supplémentaires
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CreditCard className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Carte bancaire</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Visa, Mastercard et autres cartes internationales
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Paiement sécurisé SSL
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Protection 3D Secure
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Accepté internationalement
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Banknote className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Paiement à la livraison</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Payez en espèces lors de la réception de votre commande
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Disponible dans certaines zones
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Vérifiez avant de payer
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Montant exact recommandé
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Virement bancaire</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Payez par virement bancaire pour les commandes importantes
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Pour commandes {">"} 100,000 FCFA
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Traitement sous 24h
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      Coordonnées fournies après commande
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* Security */}
            <section>
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-8">
                  <h2 className="mb-4 text-2xl font-bold">Sécurité des paiements</h2>
                  <p className="mb-6 text-muted-foreground">
                    Vos informations de paiement sont protégées par les dernières technologies de cryptage. Nous ne
                    stockons jamais vos données bancaires sur nos serveurs.
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="flex items-start gap-3">
                      <Shield className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <h3 className="mb-1 font-semibold">Cryptage SSL</h3>
                        <p className="text-sm text-muted-foreground">Toutes les transactions sont chiffrées</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Shield className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <h3 className="mb-1 font-semibold">Protection 3D Secure</h3>
                        <p className="text-sm text-muted-foreground">Validation par code SMS</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Shield className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <h3 className="mb-1 font-semibold">Conformité PCI DSS</h3>
                        <p className="text-sm text-muted-foreground">Standards de sécurité respectés</p>
                      </div>
                    </div>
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
