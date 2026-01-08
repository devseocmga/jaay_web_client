import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">Questions fréquentes</h1>
            <p className="text-pretty text-lg text-muted-foreground">Trouvez rapidement les réponses à vos questions</p>
          </div>

          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Comment passer une commande ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Pour passer une commande, parcourez nos produits, ajoutez-les à votre panier, puis cliquez sur
                  "Commander". Suivez les étapes pour saisir vos informations de livraison et de paiement.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Quels sont les modes de paiement acceptés ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Nous acceptons les paiements par Mobile Money (MTN, Orange Money), carte bancaire (Visa, Mastercard)
                  et paiement à la livraison dans certaines zones.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Quels sont les délais de livraison ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Les commandes sont livrées sous 24-48h dans les grandes villes. Pour les zones plus éloignées, le
                  délai peut aller jusqu'à 3-5 jours ouvrables. Vous recevrez un SMS avec le suivi de votre commande.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Quel est le montant minimum de commande ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Le montant minimum de commande est de 5,000 FCFA. La livraison est gratuite pour toute commande
                  supérieure à 30,000 FCFA.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Comment suivre ma commande ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Après validation de votre commande, vous recevrez un email et un SMS avec un numéro de suivi. Vous
                  pouvez également suivre votre commande depuis votre espace client.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Puis-je retourner un produit ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Les produits alimentaires ne peuvent être retournés sauf en cas de défaut ou d'erreur de livraison.
                  Contactez-nous sous 24h après réception si vous constatez un problème avec votre commande.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Les produits sont-ils frais ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Oui, nous garantissons la fraîcheur de tous nos produits. Nous travaillons avec des fournisseurs
                  certifiés et vérifions systématiquement les dates de péremption avant l'expédition.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8" className="rounded-lg border bg-card px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  Comment contacter le service client ?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Vous pouvez nous contacter par téléphone au +237 6XX XXX XXX, par email à contact@boutique.com, ou via
                  notre formulaire de contact. Notre équipe est disponible du lundi au samedi de 8h à 20h.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
