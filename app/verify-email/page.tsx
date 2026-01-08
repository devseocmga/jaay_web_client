"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import axios from "axios"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2, XCircle, Loader2 } from "lucide-react"
import Link from "next/link"

function ResendVerificationEmail() {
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

  if (success) {
    return (
      <div className="text-center">
        <p className="text-sm text-green-600 mb-2">{message}</p>
        <p className="text-xs text-muted-foreground">Vérifiez votre boîte email (et vos spams).</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleResend} className="space-y-3">
      <Input
        type="email"
        placeholder="Votre adresse email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full"
      />
      <Button type="submit" disabled={loading} className="w-full" size="sm">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          'Renvoyer l\'email de vérification'
        )}
      </Button>
      {message && !success && (
        <p className="text-sm text-destructive">{message}</p>
      )}
    </form>
  )
}

export default function VerifyEmailPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const token = searchParams.get('token')
    
    if (!token) {
      setStatus('error')
      setMessage('Token de vérification manquant')
      return
    }

    verifyEmail(token)
  }, [searchParams])

  const verifyEmail = async (token: string) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api'
      // Encoder le token pour éviter les problèmes avec les caractères spéciaux
      const encodedToken = encodeURIComponent(token)
      console.log('🔍 Vérification email - Token:', token)
      console.log('🔗 URL appelée:', `${apiUrl}/public/verify-email/${encodedToken}`)
      
      // Utiliser la route GET publique
      const response = await axios.get(
        `${apiUrl}/public/verify-email/${encodedToken}`,
        {
          headers: {
            'Accept': 'application/json'
          },
          validateStatus: (status) => status < 500 // Ne pas throw pour 404
        }
      )
      
      console.log('📥 Réponse du serveur:', response.status, response.data)

      if (response.status === 200 && response.data.token) {
        // Stocker le token et les informations du customer
        const tokenData = response.data.token
        const customer = response.data.customer

        // Extraire le token string (le token est un objet avec une propriété 'token')
        const tokenString = tokenData.token || tokenData.value
        
        if (!tokenString) {
          console.error('❌ Format de token invalide:', tokenData)
          setStatus('error')
          setMessage('Erreur: format de token invalide')
          return
        }
        
        console.log('✅ Token extrait avec succès')

        // Stocker dans les cookies
        if (typeof document !== 'undefined') {
          document.cookie = `auth_token_client=${tokenString}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
          document.cookie = `account_type=customer; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
          
          if (customer.name) {
            const nameParts = customer.name.split(' ')
            // Utiliser des cookies préfixés customer_* pour éviter les conflits avec le backoffice
            document.cookie = `customer_firstname=${encodeURIComponent(nameParts[0] || '')}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
            if (nameParts[1]) {
              document.cookie = `customer_lastname=${encodeURIComponent(nameParts[1])}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
            }
          }
          
          if (customer.email) {
            document.cookie = `customer_email=${encodeURIComponent(customer.email)}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
          }
          if (customer.phone) {
            document.cookie = `customer_phone=${encodeURIComponent(customer.phone)}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
          }
        }

        setStatus('success')
        setMessage(response.data.message || 'Email vérifié avec succès ! Vous êtes maintenant connecté.')
        
        // Rediriger vers la page d'accueil avec rechargement pour mettre à jour le contexte d'authentification
        setTimeout(() => {
          // Utiliser window.location.href pour forcer un rechargement complet et charger les cookies dans le contexte
          window.location.href = '/'
        }, 2000)
      } else {
        setStatus('error')
        setMessage(response.data.message || 'Erreur lors de la vérification')
      }
    } catch (error: any) {
      console.error('❌ Erreur vérification email:', error)
      console.error('📋 Détails:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
        url: error.config?.url
      })
      setStatus('error')
      
      if (error.response?.status === 404) {
        setMessage('Lien de vérification invalide ou expiré. Veuillez demander un nouveau lien.')
      } else if (error.response?.data?.message) {
        setMessage(error.response.data.message)
      } else {
        setMessage('Une erreur est survenue lors de la vérification de votre email')
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Vérification de l'email</CardTitle>
          <CardDescription>
            {status === 'loading' && 'Vérification en cours...'}
            {status === 'success' && 'Votre email a été vérifié'}
            {status === 'error' && 'Erreur de vérification'}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          {status === 'loading' && (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
              <p className="text-muted-foreground">Veuillez patienter...</p>
            </div>
          )}

          {status === 'success' && (
            <div className="flex flex-col items-center gap-4">
              <CheckCircle2 className="h-16 w-16 text-green-500" />
              <p className="text-lg font-medium">{message}</p>
              <p className="text-sm text-muted-foreground">
                Vous serez redirigé automatiquement...
              </p>
              <Button asChild className="mt-4">
                <Link href="/">Aller à l'accueil</Link>
              </Button>
            </div>
          )}

          {status === 'error' && (
            <div className="flex flex-col items-center gap-4">
              <XCircle className="h-16 w-16 text-destructive" />
              <p className="text-lg font-medium text-destructive">{message}</p>
              {message.includes('expiré') && (
                <div className="mt-4 p-4 bg-muted rounded-lg w-full">
                  <p className="text-sm mb-3">Le lien a expiré ? Pas de problème !</p>
                  <ResendVerificationEmail />
                </div>
              )}
              <div className="flex gap-2 mt-4">
                <Button asChild variant="outline">
                  <Link href="/">Retour à l'accueil</Link>
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

