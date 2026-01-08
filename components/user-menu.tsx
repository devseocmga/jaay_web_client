"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { UserCircle, LogOut, Heart, Package } from "lucide-react"

interface UserMenuProps {
  user: {
    name?: string
    email: string
    firstname?: string
    lastname?: string
  }
}

export function UserMenu({ user }: UserMenuProps) {
  const { logout } = useAuth()

  const getUserInitials = () => {
    if (user.firstname && user.lastname) {
      return `${user.firstname[0]}${user.lastname[0]}`.toUpperCase()
    }
    if (user.firstname) {
      return user.firstname.substring(0, 2).toUpperCase()
    }
    if (user.name) {
      const names = user.name.trim().split(" ")
      if (names.length === 1) {
        return names[0].substring(0, 2).toUpperCase()
      }
      return (names[0][0] + names[names.length - 1][0]).toUpperCase()
    }
    return user.email.substring(0, 2).toUpperCase()
  }

  const displayName = user.name || (user.firstname && user.lastname 
    ? `${user.firstname} ${user.lastname}` 
    : user.email)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-gray-50 hover:bg-gray-100">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white uppercase">
            {getUserInitials()}
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-2 shadow-2xl border-gray-100 rounded-xl">
        <div className="flex items-center gap-3 p-3 mb-2 bg-gray-50 rounded-lg">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
            <UserCircle className="h-6 w-6 text-primary" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <p className="text-sm font-bold text-gray-900 truncate">{displayName}</p>
            <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
          </div>
        </div>
        <DropdownMenuItem asChild>
          <Link href="/account" className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50">
            <UserCircle className="h-4 w-4" />
            <span>Mon compte</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/favorites" className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50">
            <Heart className="h-4 w-4" />
            <span>Mes favoris</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/mes-commandes" className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50">
            <Package className="h-4 w-4" />
            <span>Mes commandes</span>
          </Link>
        </DropdownMenuItem>
        <div className="my-1 border-t border-gray-100" />
        <DropdownMenuItem 
          onClick={logout} 
          className="flex items-center gap-3 p-3 rounded-lg cursor-pointer text-red-500 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          <span>Déconnexion</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

