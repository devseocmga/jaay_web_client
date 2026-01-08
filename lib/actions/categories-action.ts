'use server'

import { apiRequest, ActionResponse } from '@/lib/helpers'

export interface Category {
    id: number
    name: string
    imgUrl: string | null
    isActive: boolean
    createdAt: string
    updatedAt: string
    subCategories?: SubCategory[]
}

export interface SubCategory {
    id: string
    name: string
    imgUrl: string | null
    isActive: boolean
    categoryProductId: string
    createdAt: string
    updatedAt: string
}

// Interface pour les métadonnées de pagination
export interface PaginationMeta {
    currentPage: number
    perPage: number
    total: number
    lastPage: number
    firstPage: number
    hasMorePages: boolean
}

// Interface pour la réponse paginée
export interface PaginatedResponse<T> {
    data: T[]
    meta: PaginationMeta
}

// Récupérer toutes les catégories (sans pagination) - pour les sélecteurs
export async function getAllCategories(): Promise<ActionResponse<Category[]>> {
    try {
        // L'endpoint mobile retourne toutes les catégories actives
        const response = await getCategories()
        
        if (response.success && response.data) {
            return {
                success: true,
                data: response.data.data || [],
            }
        }
        
        return {
            success: false,
            message: 'Erreur lors de la récupération des catégories',
            data: [],
        }
    } catch (error: any) {
        console.error('Erreur récupération catégories:', error)
        return {
            success: false,
            message: 'Erreur lors de la récupération des catégories',
            data: [],
        }
    }
}

// Récupérer les catégories avec pagination
export async function getCategories(params?: {
    page?: number
    perPage?: number
}): Promise<ActionResponse<PaginatedResponse<Category>>> {
    try {
        const queryParams = new URLSearchParams()
        if (params?.page) queryParams.append('page', params.page.toString())
        if (params?.perPage) queryParams.append('perPage', params.perPage.toString())

        // Utiliser l'endpoint public pour les catégories web (sans authentification)
        const endpoint = `/public/categories${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
        const response = await apiRequest<{ categories: Category[] }>('GET', endpoint, undefined, { requireAuth: false })

        if (response.success && response.data) {
            // L'endpoint mobile retourne { categories: [...] } ou directement le tableau dans response.data
            // Gérer les deux formats possibles
            let categories: any[] = []
            
            if (Array.isArray(response.data)) {
                categories = response.data
            } else if ((response.data as any).categories) {
                categories = (response.data as any).categories
            } else if ((response.data as any).data && Array.isArray((response.data as any).data)) {
                categories = (response.data as any).data
            }
            
            return {
                success: true,
                data: {
                    data: categories
                        .filter((cat: any) => {
                            // Le backend filtre déjà les catégories actives, mais on double-vérifie
                            // Accepter tout sauf explicitement false
                            const isActive = cat.isActive ?? cat.is_active
                            return isActive !== false
                        })
                        .map((cat: any) => ({
                            id: cat.id,
                            name: cat.name,
                            imgUrl: cat.imgUrl || cat.img_url || null,
                            isActive: cat.isActive ?? cat.is_active ?? true,
                            createdAt: cat.createdAt || cat.created_at || new Date().toISOString(),
                            updatedAt: cat.updatedAt || cat.updated_at || new Date().toISOString(),
                            subCategories: (cat.subCategories || cat.sub_categories || [])
                                .filter((sub: any) => {
                                    const isActive = sub.isActive ?? sub.is_active
                                    return isActive !== false
                                })
                                .map((sub: any) => ({
                                    id: sub.id,
                                    name: sub.name,
                                    imgUrl: sub.imgUrl || sub.img_url || null,
                                    isActive: sub.isActive ?? sub.is_active ?? true,
                                    categoryProductId: sub.categoryProductId || sub.category_product_id,
                                    createdAt: sub.createdAt || sub.created_at,
                                    updatedAt: sub.updatedAt || sub.updated_at,
                                })),
                        })) as Category[],
                    meta: {
                        currentPage: params?.page || 1,
                        perPage: params?.perPage || categories.length,
                        total: categories.length,
                        lastPage: 1,
                        firstPage: 1,
                        hasMorePages: false,
                    },
                },
            }
        }
        
        // Si l'API retourne une erreur, logger pour debug
        console.error('Erreur récupération catégories - response:', response)

        return response as ActionResponse<PaginatedResponse<Category>>
    } catch (error: any) {
        console.error('Erreur récupération catégories:', error)
        return {
            success: false,
            message: 'Erreur lors de la récupération des catégories',
        }
    }
}

// Récupérer une catégorie par ID
export async function getCategory(id: number): Promise<ActionResponse<Category>> {
    try {
        // Pour une catégorie spécifique, récupérer toutes et filtrer
        const allCategoriesResponse = await getAllCategories()
        if (allCategoriesResponse.success && allCategoriesResponse.data) {
            const category = allCategoriesResponse.data.find(cat => cat.id === id)
            if (category) {
                return {
                    success: true,
                    data: category,
                }
            }
        }
        
        return {
            success: false,
            message: 'Catégorie non trouvée',
        }
    } catch (error: any) {
        console.error('Erreur récupération catégorie:', error)
        return {
            success: false,
            message: 'Erreur lors de la récupération de la catégorie',
        }
    }
}

