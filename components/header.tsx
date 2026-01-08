"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, User, Heart, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useCartStore } from "@/lib/stores/cart-store"
import { useFavorites } from "@/lib/favorites-context"
import { AuthDialog } from "./auth-dialog"
import { UserMenu } from "./user-menu"
import { SearchBar } from "./search-bar"
import { useSidebarSafe, SidebarTrigger } from "@/components/ui/sidebar"

// Composant wrapper qui vérifie l'existence du SidebarContext
function SafeSidebarTriggerWrapper() {
  // Utiliser le hook safe pour vérifier si on est dans un SidebarProvider
  const sidebarContext = useSidebarSafe()
  
  // Si on n'est pas dans un SidebarProvider, le contexte est null
  if (!sidebarContext) {
    return null
  }

  // Si on est dans un SidebarProvider, rendre le SidebarTrigger
  return <SidebarTrigger />
}

interface HeaderProps {
  onMenuClick?: () => void
  sidebarOpen?: boolean
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user } = useAuth()
  const cartItems = useCartStore((state) => state.items)
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0)
  const { getFavoritesCount } = useFavorites()
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Sidebar Trigger - avec ErrorBoundary pour gérer l'absence de SidebarProvider */}
            <SafeSidebarTriggerWrapper />
            
            {/* Fallback menu button pour les pages sans SidebarProvider (ModernLayout) */}
            {onMenuClick && (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onMenuClick}
                className="lg:hidden h-10 w-10 hover:bg-gray-100"
              >
                <Menu className="h-5 w-5" />
              </Button>
            )}
            
          {/* Logo */}
          <Link href="/" className="group flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
              <ShoppingCart className="h-6 w-6" />
            </div>
              <span className="text-xl font-black tracking-tight text-gray-900">
                JAAY<span className="text-primary">.</span>
            </span>
          </Link>
          </div>

          <SearchBar />

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <SearchBar variant="mobile" />

            <div className="flex items-center gap-1 md:gap-2">
            {user ? (
                <UserMenu user={user} />
              ) : (
                <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen}>
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100 cursor-pointer transition-colors duration-200" onClick={() => setIsAuthDialogOpen(true)}>
                    <User className="h-5 w-5 text-gray-700" />
                    <span className="sr-only">Compte</span>
                  </Button>
                </AuthDialog>
            )}

            {user && (
                <Button variant="ghost" size="icon" asChild className="relative h-10 w-10 rounded-full hover:bg-gray-50">
                <Link href="/favorites">
                    <Heart className="h-5 w-5 text-gray-700" />
                  {getFavoritesCount() > 0 && (
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                      {getFavoritesCount()}
                    </span>
                  )}
                  <span className="sr-only">Favoris</span>
                </Link>
              </Button>
            )}

              <Button variant="ghost" size="icon" asChild className="relative h-10 w-10 rounded-full hover:bg-gray-50">
              <Link href="/cart">
                  <ShoppingCart className="h-5 w-5 text-gray-700" />
                  {totalCartItems > 0 && (
                    <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                      {totalCartItems}
                  </span>
                )}
                <span className="sr-only">Panier</span>
              </Link>
            </Button>
                  </div>
          </div>
        </div>
      </div>
    </header>
  )
}
