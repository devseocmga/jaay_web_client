"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface RecentlyViewedProduct {
  id: number
  name: string
  price: number
  image: string
  unit: string
  category: string
  viewedAt: number
}

interface RecentlyViewedContextType {
  recentlyViewed: RecentlyViewedProduct[]
  addToRecentlyViewed: (product: Omit<RecentlyViewedProduct, "viewedAt">) => void
  getRecentlyViewed: (limit?: number) => RecentlyViewedProduct[]
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined)

const MAX_ITEMS = 20

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
  const [recentlyViewed, setRecentlyViewed] = useState<RecentlyViewedProduct[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Load recently viewed from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("recently_viewed")
    if (saved) {
      try {
        setRecentlyViewed(JSON.parse(saved))
      } catch (error) {
        console.error("Error loading recently viewed:", error)
      }
    }
    setIsInitialized(true)
  }, [])

  // Save recently viewed to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("recently_viewed", JSON.stringify(recentlyViewed))
    }
  }, [recentlyViewed, isInitialized])

  const addToRecentlyViewed = (product: Omit<RecentlyViewedProduct, "viewedAt">) => {
    setRecentlyViewed((prev) => {
      // Remove if already exists
      const filtered = prev.filter((item) => item.id !== product.id)

      // Add to beginning with current timestamp
      const updated = [{ ...product, viewedAt: Date.now() }, ...filtered]

      // Keep only MAX_ITEMS most recent
      return updated.slice(0, MAX_ITEMS)
    })
  }

  const getRecentlyViewed = (limit?: number) => {
    const sorted = [...recentlyViewed].sort((a, b) => b.viewedAt - a.viewedAt)
    return limit ? sorted.slice(0, limit) : sorted
  }

  return (
    <RecentlyViewedContext.Provider
      value={{
        recentlyViewed,
        addToRecentlyViewed,
        getRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  )
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext)
  if (context === undefined) {
    throw new Error("useRecentlyViewed must be used within a RecentlyViewedProvider")
  }
  return context
}
