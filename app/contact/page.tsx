"use client"

import { ModernLayout } from "@/components/modern-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Clock, Loader2, CheckCircle2 } from "lucide-react"
import { useState, FormEvent } from "react"
import { toast } from "sonner"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setIsSuccess(true)
        toast.success(data.message || "Message envoyé avec succès !")
        
        // Réinitialiser le formulaire
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        })

        // Réinitialiser le succès après 5 secondes
        setTimeout(() => {
          setIsSuccess(false)
        }, 5000)
      } else {
        toast.error(data.message || "Erreur lors de l'envoi du message")
        
        // Afficher les erreurs de validation si présentes
        if (data.errors) {
          Object.values(data.errors).forEach((error: any) => {
            if (Array.isArray(error)) {
              error.forEach((err) => toast.error(err))
            }
          })
        }
      }
    } catch (error) {
      console.error("Erreur:", error)
      toast.error("Une erreur est survenue. Veuillez réessayer plus tard.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ModernLayout>
      <div className="h-full bg-gray-50">
        <main className="py-12">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">Contactez-nous</h1>
              <p className="text-pretty text-lg text-muted-foreground">
                Nous sommes là pour répondre à toutes vos questions
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Contact Form */}
              <Card className="lg:col-span-2">
                <CardContent className="p-8">
                  {isSuccess && (
                    <div className="mb-6 flex items-center gap-3 rounded-lg bg-green-50 p-4 text-green-800 border border-green-200">
                      <CheckCircle2 className="h-5 w-5" />
                      <p className="text-sm font-medium">
                        Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.
                      </p>
                    </div>
                  )}

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nom complet</Label>
                        <Input 
                          id="name" 
                          placeholder="Jean Dupont" 
                          value={formData.name}
                          onChange={handleChange}
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="jean@example.com" 
                          value={formData.email}
                          onChange={handleChange}
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone (optionnel)</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+221 77 XXX XX XX" 
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Sujet</Label>
                      <Input 
                        id="subject" 
                        placeholder="Comment pouvons-nous vous aider ?" 
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Décrivez votre demande..." 
                        rows={6} 
                        className="resize-none" 
                        value={formData.message}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full sm:w-auto" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        "Envoyer le message"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Téléphone</p>
                          <p className="text-sm text-muted-foreground">+221 33 XXX XX XX</p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Email</p>
                          <p className="text-sm text-muted-foreground">
                            <a href="mailto:jaay@cmga.sn" className="hover:text-primary transition-colors">
                              jaay@cmga.sn
                            </a>
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Adresse</p>
                          <p className="text-sm text-muted-foreground">
                            Dakar, Sénégal
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Clock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Horaires</p>
                          <p className="text-sm text-muted-foreground">
                            Lun - Sam: 8h - 20h
                            <br />
                            Dimanche: 10h - 18h
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-primary/5">
                  <CardContent className="p-6">
                    <h3 className="mb-2 font-semibold">Questions fréquentes</h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Consultez notre FAQ pour des réponses rapides aux questions courantes.
                    </p>
                    <Button variant="outline" className="w-full bg-transparent">
                      Voir la FAQ
                    </Button>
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
