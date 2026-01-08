"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { useAuth } from "./auth-context"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getFavorites, addToFavorites as addFavoriteAPI, removeFromFavorites as removeFavoriteAPI } from "./actions/favorites-action"

export interface FavoriteItem {
  id: number
  name: string
  price: number
  image: string
  unit: string
  category: string
}

interface FavoritesContextType {
  favorites: FavoriteItem[]
  addToFavorites: (product: FavoriteItem) => Promise<void>
  removeFromFavorites: (productId: number) => Promise<void>
  isFavorite: (productId: number) => boolean
  getFavoritesCount: () => number
  isLoading: boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [localFavorites, setLocalFavorites] = useState<FavoriteItem[]>([])

  // Récupérer les favoris depuis l'API si l'utilisateur est connecté
  const { data: apiFavorites, isLoading } = useQuery({
    queryKey: ["favorites", user?.id],
    queryFn: async () => {
      const response = await getFavorites()
      if (!response.success || !response.data) {
        return []
      }
      // Convertir les produits API en FavoriteItem
      return response.data.map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.imgUrl || "/placeholder.svg",
        unit: "",
        category: product.categoryProduct?.name || "",
      }))
    },
    enabled: !!user,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })

  // Mutation pour ajouter un favori
  const addMutation = useMutation({
    mutationFn: (productId: number) => addFavoriteAPI(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] })
    },
  })

  // Mutation pour supprimer un favori
  const removeMutation = useMutation({
    mutationFn: (productId: number) => removeFavoriteAPI(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] })
    },
  })

  // Synchroniser avec localStorage pour les utilisateurs non connectés
  useEffect(() => {
    if (!user) {
      const savedFavorites = localStorage.getItem("favorites_guest")
      if (savedFavorites) {
        try {
          setLocalFavorites(JSON.parse(savedFavorites))
        } catch (error) {
          console.error("Error loading favorites from localStorage:", error)
        }
      } else {
        setLocalFavorites([])
      }
    }
  }, [user])

  // Sauvegarder dans localStorage pour les utilisateurs non connectés
  useEffect(() => {
    if (!user && localFavorites.length > 0) {
      localStorage.setItem("favorites_guest", JSON.stringify(localFavorites))
    }
  }, [localFavorites, user])

  const addToFavorites = useCallback(async (product: FavoriteItem) => {
    if (!user) {
      // Mode offline : utiliser localStorage
      setLocalFavorites((prev) => {
        if (prev.find((item) => item.id === product.id)) {
          return prev
        }
        return [...prev, product]
      })
      return
    }

    // Mode online : utiliser l'API
    try {
      await addMutation.mutateAsync(product.id)
    } catch (error) {
      console.error("Error adding to favorites:", error)
      // Fallback sur localStorage en cas d'erreur
      setLocalFavorites((prev) => {
        if (prev.find((item) => item.id === product.id)) {
          return prev
        }
        return [...prev, product]
      })
    }
  }, [user, addMutation])

  const removeFromFavorites = useCallback(async (productId: number) => {
    if (!user) {
      // Mode offline : utiliser localStorage
      setLocalFavorites((prev) => prev.filter((item) => item.id !== productId))
      return
    }

    // Mode online : utiliser l'API
    try {
      await removeMutation.mutateAsync(productId)
    } catch (error) {
      console.error("Error removing from favorites:", error)
      // Fallback sur localStorage en cas d'erreur
      setLocalFavorites((prev) => prev.filter((item) => item.id !== productId))
    }
  }, [user, removeMutation])

  const isFavorite = useCallback((productId: number) => {
    if (user && apiFavorites) {
      return apiFavorites.some((item) => item.id === productId)
    }
    return localFavorites.some((item) => item.id === productId)
  }, [user, apiFavorites, localFavorites])

  const getFavoritesCount = useCallback(() => {
    if (user && apiFavorites) {
      return apiFavorites.length
    }
    return localFavorites.length
  }, [user, apiFavorites, localFavorites])

  // Utiliser les favoris API si connecté, sinon localStorage
  const favorites = user && apiFavorites ? apiFavorites : localFavorites

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        getFavoritesCount,
        isLoading: isLoading && !!user,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}
