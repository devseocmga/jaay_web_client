import axios from 'axios'

export interface ActionResponse<T = any> {
    success: boolean
    data?: T
    message?: string
    errors?: Record<string, string[]>
}

// Fonction helper pour obtenir le token d'authentification client (pour les clients/customers)
export function getClientToken(): string | null {
    if (typeof document === 'undefined') return null
    
    // Vérifier d'abord le type de compte pour s'assurer qu'on est dans le web-client (pas le backoffice)
    const accountType = document.cookie
        .split(';')
        .map((c) => c.trim())
        .find((c) => c.startsWith('account_type='))
        ?.split('=')[1]
    
    // Ne retourner le token que si c'est un customer (pas un user du backoffice)
    if (accountType !== 'customer') {
        return null
    }
    
    // Utiliser le token client (les anciens utilisent auth_token_client, les nouveaux peuvent utiliser customer_auth_token_client)
    const match = document.cookie
        .split(';')
        .map((c) => c.trim())
        .find((c) => c.startsWith('auth_token_client=') || c.startsWith('customer_auth_token_client='))
    if (!match) return null
    return decodeURIComponent(match.split('=')[1])
}

// Fonction helper pour obtenir le token d'authentification serveur (pour les users/admin)
export async function getAuthToken(): Promise<string | null> {
    try {
        const cookies = await import('next/headers').then(mod => mod.cookies)
        const cookieStore = await cookies()
        return cookieStore.get('auth_token')?.value || null
    } catch {
        // Si on est côté client, retourner null
        return null
    }
}

// Fonction helper pour faire des requêtes API (peut fonctionner avec ou sans token)
export async function apiRequest<T>(
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT',
    endpoint: string,
    data?: any,
    options?: { requireAuth?: boolean }
): Promise<ActionResponse<T>> {
    try {
        // Utiliser NEXT_PUBLIC_API_URL pour le client-side, API_URL pour le server-side
        const apiUrl = typeof window !== 'undefined' 
            ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api')
            : (process.env.API_URL || 'http://localhost:3333/api')
        const fullUrl = `${apiUrl}${endpoint}`
        
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        }

        // Ajouter le token si disponible et nécessaire
        // Pour les routes publiques (requireAuth: false), ne pas envoyer de token
        // pour éviter les conflits avec les tokens du backoffice
        let token: string | null = null
        
        // Si requireAuth est true, on doit envoyer un token
        if (options?.requireAuth !== false) {
            if (typeof window !== 'undefined') {
                // Client-side: utiliser uniquement le token client (customer)
                // Ne pas utiliser le token du backoffice (auth_token)
                token = getClientToken()
            } else {
                // Server-side: utiliser le token serveur
                token = await getAuthToken()
            }
        }
        // Si requireAuth est false (route publique), on ne cherche même pas de token

        if (token) {
            headers['Authorization'] = `Bearer ${token}`
        } else if (options?.requireAuth) {
            return {
                success: false,
                message: 'Non authentifié. Veuillez vous connecter.',
            }
        }

        const response = await axios({
            method,
            url: fullUrl,
            data,
            headers,
            validateStatus: (status) => status < 500,
        })

        if (response.status >= 200 && response.status < 300) {
            return {
                success: true,
                data: response.data,
                message: response.data.message || 'Opération réussie',
            }
        }

        // Gestion spéciale de l'erreur 401 (Non autorisé)
        if (response.status === 401) {
            console.error('Erreur d\'authentification (401):', response.data)
            
            // Effacer UNIQUEMENT les cookies du customer (web-client)
            // Ne PAS toucher aux cookies du backoffice (auth_token, user_role du backoffice)
            if (typeof document !== 'undefined') {
                // Vérifier que c'est bien un customer avant de supprimer
                const accountType = document.cookie
                    .split('; ')
                    .find(row => row.startsWith('account_type='))
                    ?.split('=')[1]

                // Ne supprimer les cookies que si c'est un customer
                if (accountType === 'customer') {
                    const customerCookiesToDelete = [
                        'auth_token_client',  // Token customer uniquement
                        'account_type',
                        // Cookies préfixés customer_* (nouveaux)
                        'customer_firstname',
                        'customer_lastname',
                        'customer_email',
                        'customer_phone',
                        // Anciens cookies user_* pour compatibilité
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
            
            return {
                success: false,
                message: response.data?.message || 'Session expirée ou non autorisée. Veuillez vous reconnecter.',
                errors: response.data?.errors,
            }
        }

        return {
            success: false,
            message: response.data?.message || `Une erreur est survenue (${response.status})`,
            errors: response.data?.errors,
        }
    } catch (error: any) {
        console.error('Erreur API:', error)

        if (error.response) {
            return {
                success: false,
                message: error.response.data?.message || 'Erreur lors de la requête',
                errors: error.response.data?.errors,
            }
        }

        return {
            success: false,
            message: 'Une erreur inattendue est survenue',
        }
    }
}

// Fonction helper pour construire l'URL complète d'une image
export function getImageUrl(imgPath: string | null | undefined): string | null {
    // Utiliser NEXT_PUBLIC_API_URL pour le client-side
    const apiUrl = typeof window !== 'undefined'
        ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api')
        : (process.env.API_URL || 'http://localhost:3333/api')
    if (!imgPath) return null

    // Si l'URL est déjà complète (commence par http:// ou https://), la retourner telle quelle
    if (imgPath.startsWith('http://') || imgPath.startsWith('https://')) {
        return imgPath
    }

    // Sinon, construire l'URL complète avec l'API_URL
    // Si le chemin commence déjà par /api/, l'utiliser tel quel
    if (imgPath.startsWith('/api/')) {
        return `${apiUrl}${imgPath}`
    }
    // Sinon, ajouter /api/ devant le chemin
    const cleanPath = imgPath.startsWith('/') ? imgPath : `/${imgPath}`
    return `${apiUrl}${cleanPath}`
}

export function formatPriceToXOF(price: number): string {
    // Utilise l'API Intl pour formater correctement le prix en XOF sans décimales
    return price.toLocaleString('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });
}

