import { apiRequest, type ActionResponse } from '@/lib/helpers'
import type { Product } from './products-action'

export interface FavoriteProduct extends Product {
  favoriteId: number
  addedAt: string
}

// Récupérer tous les favoris du client
export async function getFavorites(): Promise<ActionResponse<FavoriteProduct[]>> {
  try {
    const response = await apiRequest<{ data: FavoriteProduct[] }>(
      'GET',
      '/mobile/favorites',
      undefined,
      { requireAuth: true }
    )

    if (response.success && response.data) {
      return {
        success: true,
        data: Array.isArray(response.data) ? response.data : (response.data as any).data || []
      }
    }

    return { success: false, message: response.message || 'Erreur lors de la récupération des favoris' }
  } catch (error: any) {
    console.error('Erreur récupération favoris:', error)
    return {
      success: false,
      message: 'Erreur lors de la récupération des favoris',
    }
  }
}

// Ajouter un produit aux favoris
export async function addToFavorites(productId: number): Promise<ActionResponse<{ id: number; productId: number }>> {
  try {
    const response = await apiRequest<{ data: { id: number; productId: number } }>(
      'POST',
      '/mobile/favorites',
      { productId },
      { requireAuth: true }
    )

    if (response.success && response.data) {
      return {
        success: true,
        data: (response.data as any).data || response.data
      }
    }

    return { success: false, message: response.message || 'Erreur lors de l\'ajout aux favoris' }
  } catch (error: any) {
    console.error('Erreur ajout favori:', error)
    return {
      success: false,
      message: 'Erreur lors de l\'ajout aux favoris',
    }
  }
}

// Supprimer un produit des favoris
export async function removeFromFavorites(productId: number): Promise<ActionResponse<void>> {
  try {
    const response = await apiRequest<void>(
      'DELETE',
      `/mobile/favorites/${productId}`,
      undefined,
      { requireAuth: true }
    )

    if (response.success) {
      return { success: true }
    }

    return { success: false, message: response.message || 'Erreur lors de la suppression du favori' }
  } catch (error: any) {
    console.error('Erreur suppression favori:', error)
    return {
      success: false,
      message: 'Erreur lors de la suppression du favori',
    }
  }
}

// Vérifier si un produit est dans les favoris
export async function checkFavorite(productId: number): Promise<ActionResponse<{ isFavorite: boolean; favoriteId: number | null }>> {
  try {
    const response = await apiRequest<{ data: { isFavorite: boolean; favoriteId: number | null } }>(
      'GET',
      `/mobile/favorites/check/${productId}`,
      undefined,
      { requireAuth: true }
    )

    if (response.success && response.data) {
      return {
        success: true,
        data: (response.data as any).data || response.data
      }
    }

    return { success: false, message: response.message || 'Erreur lors de la vérification du favori' }
  } catch (error: any) {
    console.error('Erreur vérification favori:', error)
    return {
      success: false,
      message: 'Erreur lors de la vérification du favori',
    }
  }
}























