'use server'

import { apiRequest, ActionResponse } from '@/lib/helpers'

export interface ProductPromo {
    id: number
    promotion?: {
        id: number
        name: string
        discount: number
        startDate: string
        endDate: string
        isActive: boolean
        customerTypeId: number | null
    }
}

export interface Product {
    id: number
    name: string
    reference: string
    description: string | null
    price: number
    imgUrl: string | null
    isActive: boolean
    categoryProductId: number
    subCategoryId: number | null
    categoryProduct?: {
        id: number
        name: string
    }
    subCategory?: {
        id: number
        name: string
    }
    productPromos?: ProductPromo[]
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

// Récupérer tous les produits avec pagination
export async function getProducts(params?: {
    search?: string
    categoryId?: string
    subCategoryId?: string
    page?: number
    perPage?: number
}): Promise<ActionResponse<PaginatedResponse<Product>>> {
    try {
        const queryParams = new URLSearchParams()
        if (params?.search) queryParams.append('search', params.search)
        if (params?.categoryId) queryParams.append('categoryId', params.categoryId)
        if (params?.subCategoryId) queryParams.append('subCategoryId', params.subCategoryId)
        if (params?.page) queryParams.append('page', params.page.toString())
        if (params?.perPage) queryParams.append('perPage', params.perPage.toString())

        // Utiliser la route publique /api/public/products (sans authentification nécessaire)
        const endpoint = `/public/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
        const response = await apiRequest<PaginatedResponse<Product>>('GET', endpoint, undefined, { requireAuth: false })

        if (response.success && response.data) {
            return {
                success: true,
                data: {
                    data: response.data.data
                        // Le backend filtre déjà les produits actifs, on fait confiance au backend
                        .map((product: any) => ({
                            id: product.id,
                            name: product.name,
                            reference: product.reference,
                            description: product.description || null,
                            price: product.price,
                            stock: product.stock || null,
                            imgUrl: product.imgUrl || product.img_url || null,
                            isActive: product.isActive ?? product.is_active ?? true,
                            categoryProductId: product.categoryProductId || product.category_product_id,
                            subCategoryId: product.subCategoryId || product.sub_category_id || null,
                            categoryProduct: product.categoryProduct || product.category_product,
                            subCategory: product.subCategory || product.sub_category,
                            productPromos: product.productPromos || [],
                            createdAt: product.createdAt || product.created_at,
                            updatedAt: product.updatedAt || product.updated_at,
                        })),
                    meta: response.data.meta,
                },
            }
        }

        return response
    } catch (error: any) {
        console.error('Erreur récupération produits:', error)
        return {
            success: false,
            message: 'Erreur lors de la récupération des produits',
        }
    }
}

// Récupérer un produit par ID (utilise la route publique)
export async function getProduct(id: number): Promise<ActionResponse<Product>> {
    try {
        const response = await apiRequest<{ data: any }>('GET', `/public/products/${id}`, undefined, { requireAuth: false })

        if (response.success && response.data) {
            const productData = response.data.data || response.data
            const product = productData as any
            return {
                success: true,
                data: {
                    id: product.id,
                    name: product.name,
                    reference: product.reference,
                    description: product.description || null,
                    price: product.price,
                    stock: product.stock || null,
                    imgUrl: product.imgUrl || product.img_url || null,
                    isActive: product.isActive ?? product.is_active ?? true,
                    categoryProductId: product.categoryProductId || product.category_product_id,
                    subCategoryId: product.subCategoryId || product.sub_category_id || null,
                    categoryProduct: product.categoryProduct || product.category_product,
                    subCategory: product.subCategory || product.sub_category,
                    productPromos: product.productPromos || [],
                    createdAt: product.createdAt || product.created_at,
                    updatedAt: product.updatedAt || product.updated_at,
                },
            }
        }

        return response
    } catch (error: any) {
        console.error('Erreur récupération produit:', error)
        return {
            success: false,
            message: 'Erreur lors de la récupération du produit',
        }
    }
}

// Récupérer les produits les plus vendus (populaires)
export async function getPopularProducts(params?: {
    perPage?: number
}): Promise<ActionResponse<Product[]>> {
    try {
        const queryParams = new URLSearchParams()
        if (params?.perPage) queryParams.append('perPage', params.perPage.toString())

        const endpoint = `/public/products/popular${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
        const response = await apiRequest<{ data: Product[] }>('GET', endpoint, undefined, { requireAuth: false })

        if (response.success && response.data) {
            const products = (response.data as any).data || response.data
            return {
                success: true,
                data: Array.isArray(products) ? products
                    // Le backend filtre déjà les produits actifs, on fait confiance au backend
                    .map((product: any) => ({
                        id: product.id,
                        name: product.name,
                        reference: product.reference,
                        description: product.description || null,
                        price: product.price,
                        imgUrl: product.imgUrl || product.img_url || null,
                        isActive: product.isActive ?? product.is_active ?? true,
                        categoryProductId: product.categoryProductId || product.category_product_id,
                        subCategoryId: product.subCategoryId || product.sub_category_id || null,
                        categoryProduct: product.categoryProduct || product.category_product,
                        subCategory: product.subCategory || product.sub_category,
                        productPromos: product.productPromos || [],
                        createdAt: product.createdAt || product.created_at,
                        updatedAt: product.updatedAt || product.updated_at,
                    })) : [],
            }
        }

        return { success: false, message: response.message || 'Erreur lors de la récupération des produits populaires' }
    } catch (error: any) {
        console.error('Erreur récupération produits populaires:', error)
        return {
            success: false,
            message: 'Erreur lors de la récupération des produits populaires',
        }
    }
}

// Interface pour les produits en promotion
export interface ProductWithPromo extends Product {
    discount: number
    promoName: string
    originalPrice: number
    discountedPrice: number
    promoStartDate: string
    promoEndDate: string
    promoCustomerTypeId: number | null
    promoIsActive: boolean
}

// Récupérer les produits en promotion (sans authentification)
export async function getPromotionProducts(params?: {
    perPage?: number
}): Promise<ActionResponse<ProductWithPromo[]>> {
    try {
        const queryParams = new URLSearchParams()
        if (params?.perPage) queryParams.append('perPage', params.perPage.toString())

        const endpoint = `/public/products/promotions${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
        const response = await apiRequest<{ data: ProductWithPromo[] }>('GET', endpoint, undefined, { requireAuth: false })

        if (response.success && response.data) {
            const products = (response.data as any).data || response.data
            return {
                success: true,
                data: Array.isArray(products) ? products
                    // Le backend filtre déjà les produits actifs, on fait confiance au backend
                    .map((product: any) => ({
                        id: product.id,
                        name: product.name,
                        reference: product.reference,
                        description: product.description || null,
                        price: product.price,
                        imgUrl: product.imgUrl || product.img_url || null,
                        isActive: product.isActive ?? product.is_active ?? true,
                        categoryProductId: product.categoryProductId || product.category_product_id,
                        subCategoryId: product.subCategoryId || product.sub_category_id || null,
                        categoryProduct: product.categoryProduct || product.category_product,
                        subCategory: product.subCategory || product.sub_category,
                        createdAt: product.createdAt || product.created_at,
                        updatedAt: product.updatedAt || product.updated_at,
                        discount: product.discount,
                        promoName: product.promoName || product.promo_name,
                        originalPrice: product.originalPrice || product.original_price,
                        discountedPrice: product.discountedPrice || product.discounted_price,
                        promoStartDate: product.promoStartDate || product.promo_start_date,
                        promoEndDate: product.promoEndDate || product.promo_end_date,
                        promoCustomerTypeId: product.promoCustomerTypeId ?? product.promo_customer_type_id ?? null,
                        promoIsActive: product.promoIsActive ?? product.promo_is_active ?? false,
                    })) : [],
            }
        }

        return { success: false, message: response.message || 'Erreur lors de la récupération des produits en promotion' }
    } catch (error: any) {
        console.error('Erreur récupération produits en promo:', error)
        return {
            success: false,
            message: 'Erreur lors de la récupération des produits en promotion',
        }
    }
}

