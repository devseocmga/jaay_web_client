"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  firstname?: string
  lastname?: string
  name?: string
  email: string
  phone?: string
  role?: string
}

interface AuthContextType {
  user: User | null
  sendLoginCode: (email?: string, phone?: string) => Promise<{ success: boolean; message?: string; tmpToken?: string; loginType?: 'email' | 'phone' }>
  verifyLogin: (code: string, tmpToken: string, loginType: 'email' | 'phone') => Promise<{ success: boolean; message?: string; user?: User }>
  signup: (data: { firstname: string; lastname: string; email: string; phone: string; password: string }) => Promise<{ success: boolean; message?: string; errors?: any }>
  logout: () => Promise<void>
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Fonction pour charger les informations utilisateur depuis les cookies
  // IMPORTANT: Ne charger que les customers (account_type === 'customer')
  // Utiliser des cookies préfixés (customer_*) pour éviter les conflits avec le backoffice
  const loadUserFromCookies = () => {
    if (typeof document !== 'undefined') {
      // Vérifier d'abord le type de compte - CRITIQUE pour séparer backoffice et web-client
      const accountType = document.cookie
        .split('; ')
        .find(row => row.startsWith('account_type='))
        ?.split('=')[1]

      // Ne charger que si c'est un customer (pas un user du backoffice)
      if (accountType !== 'customer') {
        setUser(null)
        return
      }

      // Utiliser les cookies préfixés customer_* pour éviter les conflits avec le backoffice
      // Fallback sur user_* pour compatibilité avec les anciennes sessions
      const firstname = document.cookie
        .split('; ')
        .find(row => row.startsWith('customer_firstname='))
        ?.split('=')[1]
        || document.cookie
        .split('; ')
        .find(row => row.startsWith('user_firstname='))
        ?.split('=')[1]
      
      const lastname = document.cookie
        .split('; ')
        .find(row => row.startsWith('customer_lastname='))
        ?.split('=')[1]
        || document.cookie
        .split('; ')
        .find(row => row.startsWith('user_lastname='))
        ?.split('=')[1]
      
      const email = document.cookie
        .split('; ')
        .find(row => row.startsWith('customer_email='))
        ?.split('=')[1]
        || document.cookie
        .split('; ')
        .find(row => row.startsWith('user_email='))
        ?.split('=')[1]
      
      const phone = document.cookie
        .split('; ')
        .find(row => row.startsWith('customer_phone='))
        ?.split('=')[1]
        || document.cookie
        .split('; ')
        .find(row => row.startsWith('user_phone='))
        ?.split('=')[1]

      // Pour les customers, le role est toujours 'customer'
      const role = 'customer'

      const token = document.cookie
        .split('; ')
        .find(row => row.startsWith('auth_token_client='))
        ?.split('=')[1]

      // Vérifier qu'on a bien un token client (customer) ET que c'est bien un customer
      // ET qu'on a soit un email soit un téléphone (pour les connexions par téléphone)
      if ((email || phone) && token && accountType === 'customer') {
        setUser({
          id: '1', // Vous pouvez récupérer l'ID depuis l'API si nécessaire
          firstname: firstname ? decodeURIComponent(firstname) : undefined,
          lastname: lastname ? decodeURIComponent(lastname) : undefined,
          name: firstname && lastname ? `${decodeURIComponent(firstname)} ${decodeURIComponent(lastname)}` : undefined,
          email: email ? decodeURIComponent(email) : '', // Email peut être vide pour connexion par téléphone
          phone: phone ? decodeURIComponent(phone) : undefined,
          role: 'customer', // Toujours customer pour le web-client
        })
      } else {
        setUser(null)
      }
    }
  }

  useEffect(() => {
    loadUserFromCookies()
    setIsLoading(false)

    // Écouter les changements de stockage (pour détecter les déconnexions)
    const handleStorageChange = () => {
      loadUserFromCookies()
    }

    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const sendLoginCode = async (email?: string, phone?: string, password?: string) => {
    try {
      const { sendWebLoginCodeClient } = await import('./auth-client')
      const result = await sendWebLoginCodeClient(email, phone, password)
      if (result.status === 200) {
        return {
          success: true,
          message: result.message,
          tmpToken: result.token,
          loginType: result.loginType
        }
      }
      return {
        success: false,
        message: result.message || "Échec de l'envoi du code"
      }
    } catch (error) {
      console.error('Erreur envoi code:', error)
      return {
        success: false,
        message: "Une erreur est survenue lors de l'envoi du code"
      }
    }
  }

  const verifyLogin = async (code: string, tmpToken: string, loginType: 'email' | 'phone') => {
    try {
      // Sauvegarder le panier avant la connexion pour le préserver
      let savedCart: any = null
      if (typeof window !== 'undefined') {
        const cartData = localStorage.getItem('cart-storage')
        if (cartData) {
          savedCart = JSON.parse(cartData)
        }
      }

      const { verifyWebLoginClient } = await import('./auth-client')
      const result = await verifyWebLoginClient(code, tmpToken, loginType)
      
      // Vérifier si l'email doit être vérifié
      if (result.status === 403 && result.data?.requiresEmailVerification) {
        // Importer dynamiquement toast pour éviter les problèmes SSR
        const { toast } = await import('sonner')
        toast.error('Email non vérifié', {
          description: result.data.message || 'Votre adresse email doit être vérifiée avant de vous connecter. Un nouveau mail de vérification vous a été envoyé.',
          duration: 8000,
        })
        return {
          success: false,
          message: result.data.message || "Email non vérifié"
        }
      }
      
      if (result.status === 200 && result.user) {
        // Le customer a un champ 'name' (pas firstname/lastname séparés)
        // Extraire firstname et lastname depuis name si disponible
        let firstname: string | undefined
        let lastname: string | undefined
        let name: string | undefined

        if (result.user.name) {
          name = result.user.name
          const nameParts = result.user.name.split(' ')
          firstname = nameParts[0] || undefined
          lastname = nameParts.slice(1).join(' ') || undefined
        } else if (result.user.firstname || result.user.lastname) {
          firstname = result.user.firstname
          lastname = result.user.lastname
          name = result.user.firstname && result.user.lastname 
            ? `${result.user.firstname} ${result.user.lastname}` 
            : result.user.firstname || result.user.lastname || undefined
        }

        const userData: User = {
          id: result.user.id?.toString() || '1',
          firstname,
          lastname,
          name,
          email: result.user.email || '', // Email peut être vide pour connexion par téléphone
          phone: result.user.phone,
          role: result.user.role || 'customer',
        }
        setUser(userData)

        // Restaurer le panier après la connexion
        if (typeof window !== 'undefined') {
          try {
            // Utiliser la sauvegarde de secours si le panier principal a disparu
            if (savedCart) {
              localStorage.setItem('cart-storage', JSON.stringify(savedCart))
            } else {
              // Vérifier s'il y a une sauvegarde de secours
              const backupCart = localStorage.getItem('cart-storage-backup')
              if (backupCart) {
                localStorage.setItem('cart-storage', backupCart)
                // Nettoyer la sauvegarde de secours après restauration
                localStorage.removeItem('cart-storage-backup')
              }
            }
          } catch (error) {
            console.warn('Erreur lors de la restauration du panier:', error)
          }
        }

        // Recharger pour mettre à jour les cookies côté serveur également
        if (typeof window !== 'undefined') {
          window.location.reload()
        }
        return {
          success: true,
          message: result.message,
          user: userData
        }
      }
      return {
        success: false,
        message: result.message || "Échec de la connexion"
      }
    } catch (error) {
      console.error('Erreur vérification code:', error)
      return {
        success: false,
        message: "Une erreur est survenue lors de la vérification du code"
      }
    }
  }

  const signup = async (data: { firstname: string; lastname: string; email: string; phone: string; password: string }) => {
    try {
      // Sauvegarder le panier avant l'inscription pour le préserver
      // Créer une sauvegarde de secours dans une clé temporaire
      if (typeof window !== 'undefined') {
        try {
          const cartData = localStorage.getItem('cart-storage')
          if (cartData) {
            // Créer une sauvegarde de secours
            localStorage.setItem('cart-storage-backup', cartData)
          }
        } catch (error) {
          console.warn('Erreur lors de la sauvegarde du panier lors de l\'inscription:', error)
        }
      }

      // Utiliser signupCustomerClient pour créer un Customer (pas un User)
      const { signupCustomerClient } = await import('./auth-client')
      const result = await signupCustomerClient(data)
      
      if (result.status === 201) {
        return {
          success: true,
          message: result.message || 'Inscription réussie. Vérifiez votre email pour le code de vérification.'
        }
      }
      
      return {
        success: false,
        message: result.message || "Échec de l'inscription",
        errors: result.errors
      }
    } catch (error) {
      console.error('Erreur inscription:', error)
      return {
        success: false,
        message: "Une erreur est survenue lors de l'inscription"
      }
    }
  }

  const logout = async () => {
    try {
      const { logoutClient } = await import('./auth-client')
      // Nettoyer uniquement les cookies du customer (web-client)
      // Ne pas toucher aux cookies du backoffice
      logoutClient()
      setUser(null)
      // Recharger la page pour nettoyer tous les états
      if (typeof window !== 'undefined') {
        window.location.href = '/'
      }
    } catch (error) {
      console.error('Erreur déconnexion:', error)
      // Même en cas d'erreur, nettoyer l'état local
      setUser(null)
      if (typeof window !== 'undefined') {
        window.location.href = '/'
      }
    }
  }

  return <AuthContext.Provider value={{ user, sendLoginCode, verifyLogin, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
