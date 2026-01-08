/**
 * Fonctions client pour l'authentification
 * Ces fonctions font des appels HTTP directs aux API depuis le client
 */

import axios from 'axios'

export interface LoginResponse {
  status: number
  message?: string
  token?: any
  user?: any
  loginType?: 'email' | 'phone'
  errors?: any
  data?: any // Pour les données supplémentaires comme requiresEmailVerification
}

/**
 * Envoie un code de connexion pour les CUSTOMERS (web-client)
 * - Par email : nécessite email + password, envoie un code par email
 * - Par téléphone : nécessite uniquement le téléphone, envoie un code par SMS
 */
export const sendWebLoginCodeClient = async (email?: string, phone?: string, password?: string): Promise<LoginResponse> => {
  try {
    if (!email && !phone) {
      return {
        status: 400,
        message: "L'email ou le numéro de téléphone est requis."
      }
    }

    const apiUrl = process.env.API_URL || 'http://localhost:3333/api'
    let response

    // Connexion par email : nécessite le mot de passe
    if (email) {
      if (!password) {
        return {
          status: 400,
          message: "L'email et le mot de passe sont requis."
        }
      }

      response = await axios.post(
        `${apiUrl}/web-client/send-customer-email-login`,
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          validateStatus: (status) => status < 500
        }
      )
    } 
    // Connexion par téléphone : pas besoin de mot de passe
    else if (phone) {
      response = await axios.post(
        `${apiUrl}/web-client/send-customer-phone-login`,
        { phone },
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        validateStatus: (status) => status < 500
      }
    )
    } else {
      return {
        status: 400,
        message: "L'email ou le numéro de téléphone est requis."
      }
    }

    if (response && response.status === 200) {
      return {
        status: 200,
        message: response.data.message || 'Code envoyé avec succès',
        token: response.data.tmpToken,
        loginType: response.data.loginType
      }
    }

    return {
      status: response?.status || 500,
      message: response?.data?.message || "Échec de l'envoi du code"
    }
  } catch (error: any) {
    console.error('Erreur envoi code de connexion:', error)

    if (error.response) {
      return {
        status: error.response.status,
        message: error.response.data.message || "Erreur lors de l'envoi du code"
      }
    }

    return {
      status: 500,
      message: "Une erreur inattendue est survenue"
    }
  }
}

/**
 * Vérifie le code de connexion et authentifie le CUSTOMER (web-client)
 */
export const verifyWebLoginClient = async (
  code: string,
  tmpToken: string,
  loginType: 'email' | 'phone'
): Promise<LoginResponse> => {
  try {
    const apiUrl = process.env.API_URL || 'http://localhost:3333/api'
    // Utiliser l'endpoint dédié aux customers
    const response = await axios.post(
      `${apiUrl}/web-client/verify-customer-web-login`,
      { code, tmpToken, loginType },
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        validateStatus: (status) => status < 500
      }
    )

    // Gérer le cas où l'email doit être vérifié (403)
    if (response.status === 403 && response.data.requiresEmailVerification) {
      return {
        status: 403,
        message: response.data.message,
        data: response.data
      }
    }

    if (response.status === 200) {
      // Stocker le token dans un cookie côté client (non httpOnly)
      if (typeof document !== 'undefined' && response.data.token?.token) {
        const token = response.data.token.token
        document.cookie = `auth_token_client=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
        
        // Récupérer les infos du customer uniquement
        const customer = response.data.customer
        
        if (customer) {
          // Stocker le type de compte (toujours 'customer' pour web-client)
          // Utiliser un cookie spécifique pour éviter les conflits avec le backoffice
          document.cookie = `account_type=customer; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
          
          // Utiliser des noms de cookies préfixés pour éviter les conflits avec le backoffice
          // Le backoffice utilise user_*, le web-client utilise customer_* pour une séparation complète
          if (customer.name) {
            const nameParts = customer.name.split(' ')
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
          
          // Garder aussi les anciens noms pour compatibilité, mais avec account_type pour les différencier
          // (sera supprimé progressivement)
        }
      }

      return {
        status: 200,
        message: 'Connexion réussie',
        token: response.data.token,
        user: response.data.customer
      }
    }

    return {
      status: response.status,
      message: response.data.message || "Échec de la connexion"
    }
  } catch (error: any) {
    console.error('Erreur de connexion:', error)

    if (error.response) {
      return {
        status: error.response.status,
        message: error.response.data.message || "Erreur lors de la connexion"
      }
    }

    return {
      status: 500,
      message: "Une erreur inattendue est survenue"
    }
  }
}

/**
 * Inscription côté client
 */
export const signupClient = async (data: {
    firstname: string
    lastname: string
    email: string
    phone?: string
    password: string
}): Promise<LoginResponse> => {
    try {
        const apiUrl = process.env.API_URL || 'http://localhost:3333/api'
        const response = await axios.post(
            `${apiUrl}/signup`,
            data,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                validateStatus: (status) => status < 500
            }
        )

        if (response.status === 201) {
            return {
                status: 201,
                message: response.data.message || 'Inscription réussie',
                user: response.data.user
            }
        }

        return {
            status: response.status,
            message: response.data.message || "Échec de l'inscription",
            errors: response.data.errors
        }
    } catch (error: any) {
        console.error('Erreur inscription:', error)

        if (error.response) {
            return {
                status: error.response.status,
                message: error.response.data.message || "Erreur lors de l'inscription",
                errors: error.response.data.errors
            }
        }

        return {
            status: 500,
            message: "Une erreur inattendue est survenue"
        }
    }
}

/**
 * Inscription côté client (Customer) - pour web-client
 */
export const signupCustomerClient = async (data: {
    firstname: string
    lastname: string
    email: string
    phone: string
    password: string
}): Promise<LoginResponse> => {
    try {
        const apiUrl = process.env.API_URL || 'http://localhost:3333/api'
        const response = await axios.post(
            `${apiUrl}/web-client/signup-customer`,
            data,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                validateStatus: (status) => status < 500
            }
        )

        if (response.status === 201) {
            return {
                status: 201,
                message: response.data.message || 'Inscription réussie. Vérifiez votre email pour le code de vérification.',
                user: response.data.customer,
                token: response.data.tmpToken
            }
        }

        return {
            status: response.status,
            message: response.data.message || "Échec de l'inscription",
            errors: response.data.errors
        }
    } catch (error: any) {
        console.error('Erreur inscription customer:', error)

        if (error.response) {
            return {
                status: error.response.status,
                message: error.response.data.message || "Erreur lors de l'inscription",
                errors: error.response.data.errors
            }
        }

        return {
            status: 500,
            message: "Une erreur inattendue est survenue"
        }
    }
}

/**
 * Déconnexion côté client pour les CUSTOMERS (web-client)
 * IMPORTANT: Ne supprime QUE les cookies du customer, pas ceux du backoffice
 */
export const logoutClient = async () => {
  try {
    // Vérifier que c'est bien un customer (pas un user du backoffice)
    if (typeof document !== 'undefined') {
      const accountType = document.cookie
        .split('; ')
        .find(row => row.startsWith('account_type='))
        ?.split('=')[1]

      // Ne déconnecter que si c'est un customer
      if (accountType !== 'customer') {
        return
      }
    }

    // Appeler l'endpoint de déconnexion pour invalider le token côté serveur
    const apiUrl = process.env.API_URL || 'http://localhost:3333/api'
    const token = typeof document !== 'undefined' 
      ? document.cookie.split('; ').find(row => row.startsWith('auth_token_client='))?.split('=')[1]
      : null

    if (token) {
      try {
        await axios.post(
          `${apiUrl}/web-client/logout-customer`,
          {},
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            validateStatus: (status) => status < 500
          }
        )
      } catch (error) {
        // Ignorer les erreurs de déconnexion serveur, on nettoie côté client quand même
        console.warn('Erreur lors de l\'appel de déconnexion serveur:', error)
      }
    }
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error)
  } finally {
    // Supprimer UNIQUEMENT les cookies du customer (web-client)
    // Ne PAS supprimer auth_token (utilisé par le backoffice)
  if (typeof document !== 'undefined') {
      const customerCookiesToDelete = [
        'auth_token_client',  // Token customer uniquement
        'account_type',       // Type de compte
        // Cookies préfixés customer_* (nouveaux)
        'customer_firstname',
        'customer_lastname',
        'customer_email',
        'customer_phone',
        // Anciens cookies user_* pour compatibilité (si account_type === customer)
      'user_firstname',
      'user_lastname',
      'user_email',
      'user_phone'
        // Ne PAS supprimer 'auth_token' ni 'user_role' (utilisés par le backoffice)
    ]
    
      customerCookiesToDelete.forEach(cookieName => {
      document.cookie = `${cookieName}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
    })
    }
  }
}

