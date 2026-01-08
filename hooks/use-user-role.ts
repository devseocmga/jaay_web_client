"use client"

import { useQuery } from "@tanstack/react-query"

export function useUserRole() {
  const { data: userRole, isLoading } = useQuery({
    queryKey: ["userRole"],
    queryFn: () => {
      // Fonction pour lire le cookie
      const getCookie = (name: string) => {
        if (typeof window === "undefined") return null
        const value = `; ${document.cookie}`
        const parts = value.split(`; ${name}=`)
        if (parts.length === 2) return parts.pop()?.split(';').shift()
        return null
      }
      
      const role = getCookie('user_role')
      return role || ""
    },
    staleTime: Infinity, // Le rôle ne change pas pendant la session
    gcTime: Infinity, // Garder en cache indéfiniment
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    initialData: () => {
      // Lecture synchrone au montage pour éviter le flash
      if (typeof window === "undefined") return ""
      const getCookie = (name: string) => {
        const value = `; ${document.cookie}`
        const parts = value.split(`; ${name}=`)
        if (parts.length === 2) return parts.pop()?.split(';').shift()
        return null
      }
      return getCookie('user_role') || ""
    },
  })

  return { userRole: userRole || "", isLoading }
}

