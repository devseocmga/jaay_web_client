"use client"

import { useRouter } from "next/navigation"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useUserInfo } from "@/hooks/use-user-info"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { User, Settings, LogOut } from "lucide-react"
import { logout } from "@/lib/auth"
import NotificationsMenu from "./NotificationsMenu"

export default function DashboardHeader() {
  const router = useRouter()
  const { userInfo, initials } = useUserInfo()

  const handleLogout = async () => {
    await logout()
    router.push("/")
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border glass-effect shadow-card px-6">
      <SidebarTrigger className="hover:bg-accent/50 rounded-lg transition-colors" />
      <Separator orientation="vertical" className="h-6" />
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <NotificationsMenu />
        <Separator orientation="vertical" className="h-6 hidden sm:block" />
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-foreground">
            {userInfo.firstname && userInfo.lastname 
              ? `${userInfo.firstname} ${userInfo.lastname}`
              : "Administrateur"
            }
          </p>
          <p className="text-xs text-muted-foreground">{userInfo.role}</p>
        </div>
        
        {/* Avatar cliquable avec menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-primary ring-2 ring-primary/20 hover:ring-4 hover:ring-primary/30 transition-all cursor-pointer focus:outline-none focus:ring-4 focus:ring-primary/40">
              <span className="text-sm font-bold text-primary-foreground">
                {initials}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[240px]">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {userInfo.firstname && userInfo.lastname 
                    ? `${userInfo.firstname} ${userInfo.lastname}`
                    : "Mon compte"
                  }
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {userInfo.email || "Administrateur"}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => router.push("/profile")}
              className="cursor-pointer"
            >
              <User className="mr-2 h-4 w-4" />
              <span>Mon profil</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => router.push("/settings")}
              className="cursor-pointer"
            >
              <Settings className="mr-2 h-4 w-4" />
              <span>Paramètres</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="cursor-pointer text-destructive focus:text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Déconnexion</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

