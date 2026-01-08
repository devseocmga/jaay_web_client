"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2, Loader2, Mail } from "lucide-react"
import Link from "next/link"

export default function ResendVerificationPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api'
      const response = await axios.post(
        `${apiUrl}/web-client/resend-verification-email`,
        { email },
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        }
      )

      setSuccess(true)
      setMessage(response.data.message || 'Email de vérification envoyé !')
    } catch (error: any) {
      setSuccess(false)
      if (error.response?.data?.message) {
        setMessage(error.response.data.message)
      } else {
        setMessage('Une erreur est survenue. Veuillez réessayer.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Mail className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl">Renvoyer l'email de vérification</CardTitle>
          <CardDescription>
            {success 
              ? "Email envoyé ! Vérifiez votre boîte de réception."
              : "Entrez votre adresse email pour recevoir un nouveau lien de vérification."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="text-center space-y-4">
              <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
              <p className="text-lg font-medium">{message}</p>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Si vous ne recevez pas l'email dans quelques minutes, vérifiez votre dossier spam.
                </p>
              </div>
              <div className="flex gap-2 pt-4">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/">Retour à l'accueil</Link>
                </Button>
                <Button 
                  onClick={() => {
                    setSuccess(false)
                    setEmail('')
                    setMessage('')
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Renvoyer un autre email
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleResend} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Adresse email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              {message && (
                <div className={`p-3 rounded-lg text-sm ${
                  message.includes('déjà vérifié') 
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-destructive/10 text-destructive border border-destructive/20'
                }`}>
                  {message}
                </div>
              )}

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Mail className="mr-2 h-4 w-4" />
                    Renvoyer l'email de vérification
                  </>
                )}
              </Button>

              <div className="text-center pt-4 border-t">
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary">
                  Retour à l'accueil
                </Link>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}


