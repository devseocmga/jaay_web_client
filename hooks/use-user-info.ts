"use client"

import { useQuery } from "@tanstack/react-query"

export interface UserInfo {
  firstname: string
  lastname: string
  email: string
  role: string
}

// Fonction helper pour lire et décoder les cookies
const getCookie = (name: string): string | null => {
  if (typeof window === "undefined") return null
  
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  
  if (parts.length === 2) {
    const cookieValue = parts.pop()?.split(';').shift()
    if (cookieValue) {
      try {
        // Décoder l'URI au cas où les valeurs sont encodées
        return decodeURIComponent(cookieValue)
      } catch {
        return cookieValue
      }
    }
  }
  return null
}

// Fonction pour récupérer toutes les infos utilisateur
const getUserInfoFromCookies = (): UserInfo => {
  const firstname = getCookie('user_firstname') || ""
  const lastname = getCookie('user_lastname') || ""
  const email = getCookie('user_email') || ""
  const role = getCookie('user_role') || ""
  
  // Debug en développement
  if (process.env.NODE_ENV === 'development') {
    console.log('🔍 Cookies lus:', { firstname, lastname, email, role })
  }
  
  return { firstname, lastname, email, role }
}

export function useUserInfo() {
  const { data: userInfo, isLoading } = useQuery<UserInfo>({
    queryKey: ["userInfo"],
    queryFn: getUserInfoFromCookies,
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    initialData: getUserInfoFromCookies,
  })

  // Calculer les initiales
  const getInitials = () => {
    if (!userInfo) return "A"
    
    const firstInitial = userInfo.firstname?.charAt(0)?.toUpperCase() || ""
    const lastInitial = userInfo.lastname?.charAt(0)?.toUpperCase() || ""
    
    if (firstInitial && lastInitial) {
      return `${firstInitial}${lastInitial}`
    } else if (firstInitial) {
      return firstInitial
    } else if (lastInitial) {
      return lastInitial
    } else if (userInfo.email) {
      return userInfo.email.charAt(0).toUpperCase()
    }
    
    return "A"
  }

  return { 
    userInfo: userInfo || { firstname: "", lastname: "", email: "", role: "" }, 
    initials: getInitials(),
    isLoading 
  }
}

