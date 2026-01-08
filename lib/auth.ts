"use client"

export const logout = async () => {
  // Supprimer les cookies côté client
  if (typeof document !== "undefined") {
    const cookiesToDelete = [
      'auth_token',
      'auth_token_client',
      'user_role',
      'user_firstname',
      'user_lastname',
      'user_email'
    ]
    
    cookiesToDelete.forEach(cookieName => {
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
    })
  }
  
  // Rediriger vers la page d'accueil
  if (typeof window !== "undefined") {
    window.location.href = "/"
  }
}

