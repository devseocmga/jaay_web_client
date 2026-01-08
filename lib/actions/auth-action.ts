'use server'

import axios from 'axios'
import { cookies } from 'next/headers'

export interface LoginResponse {
    status: number
    message?: string
    token?: any
    user?: any
    loginType?: 'email' | 'phone'
    errors?: any
}

/**
 * Envoie un code de connexion par email ou SMS (téléphone)
 * @param email - Email de l'utilisateur (optionnel si phone fourni)
 * @param phone - Numéro de téléphone de l'utilisateur (optionnel si email fourni)
 * @returns Response avec tmpToken et loginType
 */
export const sendWebLoginCode = async (email?: string, phone?: string): Promise<LoginResponse> => {
    try {
        // Vérifier qu'au moins un des deux est fourni
        if (!email && !phone) {
            return {
                status: 400,
                message: "L'email ou le numéro de téléphone est requis."
            }
        }

        const payload: { email?: string; phone?: string } = {}
        if (email) payload.email = email
        if (phone) payload.phone = phone

        const apiUrl = process.env.API_URL || 'http://localhost:3333/api'
        const response = await axios.post(
            `${apiUrl}/send-web-login`,
            payload,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                validateStatus: (status) => {
                    return status < 500
                }
            }
        )

        if (response.status === 200) {
            return {
                status: 200,
                message: response.data.message || 'Code envoyé avec succès',
                token: response.data.tmpToken,
                loginType: response.data.loginType
            }
        }

        return {
            status: response.status,
            message: response.data.message || "Échec de l'envoi du code"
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
 * Vérifie le code de connexion et authentifie l'utilisateur
 * @param code - Code OTP ou passwordCode reçu
 * @param tmpToken - Token temporaire reçu lors de l'envoi du code
 * @param loginType - Type de connexion: 'email' ou 'phone'
 * @returns Response avec token d'authentification et informations utilisateur
 */
export const verifyWebLogin = async (code: string, tmpToken: string, loginType: 'email' | 'phone'): Promise<LoginResponse> => {
    try {
        const apiUrl = process.env.API_URL || 'http://localhost:3333/api'
        const response = await axios.post(
            `${apiUrl}/verify-web-login`,
            {
                code,
                tmpToken,
                loginType
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                validateStatus: (status) => {
                    return status < 500
                }
            }
        )

        if (response.status === 200) {
            // Stocker le token dans les cookies
            const cookieStore = await cookies()
            cookieStore.set('auth_token', response.data.token.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7 // 7 jours
            })
            
            // Dupliquer le token en cookie non httpOnly pour l'ajouter aux appels fetch côté client
            cookieStore.set('auth_token_client', response.data.token.token, {
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            })
            
            axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token.token}`

            const cookieOptions = {
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax' as const,
                maxAge: 60 * 60 * 24 * 7 // 7 jours
            }

            // Stocker les informations de l'utilisateur dans les cookies (non httpOnly pour accès client)
            if (response.data.user?.role) {
                cookieStore.set('user_role', response.data.user.role, cookieOptions)
            }
            if (response.data.user?.firstname) {
                cookieStore.set('user_firstname', response.data.user.firstname, cookieOptions)
            }
            if (response.data.user?.lastname) {
                cookieStore.set('user_lastname', response.data.user.lastname, cookieOptions)
            }
            if (response.data.user?.email) {
                cookieStore.set('user_email', response.data.user.email, cookieOptions)
            }
            if (response.data.user?.phone) {
                cookieStore.set('user_phone', response.data.user.phone, cookieOptions)
            }

            return {
                status: 200,
                message: 'Connexion réussie',
                token: response.data.token,
                user: response.data.user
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
 * Inscription d'un nouvel utilisateur
 */
export const signup = async (data: {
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
                validateStatus: (status) => {
                    return status < 500
                }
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
 * Déconnexion de l'utilisateur (supprime les cookies)
 */
export const logout = async () => {
    const cookieStore = await cookies()
    cookieStore.delete('auth_token')
    cookieStore.delete('auth_token_client')
    cookieStore.delete('user_role')
    cookieStore.delete('user_firstname')
    cookieStore.delete('user_lastname')
    cookieStore.delete('user_email')
    cookieStore.delete('user_phone')
}

