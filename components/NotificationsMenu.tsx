"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Bell, Check, Loader2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useNotificationsPolling } from "@/hooks/use-notifications"
import type { NotificationItem } from "@/hooks/use-notifications"

export default function NotificationsMenu() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const { data, unreadCount, isLoading, markAsRead } = useNotificationsPolling()

  const notifications = data?.data ?? []
  const unreadNotifications = notifications.filter((n) => !n.read_at && !(n as any).readAt)

  const formatDate = (value?: string | null) => {
    if (!value) return ''
    const d = new Date(value)
    if (Number.isNaN(d.getTime())) return ''
    return d.toLocaleString()
  }

  const getNotificationLink = (notif: NotificationItem): string | null => {
    // Helper pour obtenir l'ID (gère camelCase et snake_case)
    const getOrderId = () => notif.order_id ?? notif.orderId
    const getCustomerId = () => notif.customer_id ?? notif.customerId
    const getUserId = () => notif.user_id ?? notif.userId
    
    // Nouvelle commande -> détails de la commande
    const orderId = getOrderId()
    if (notif.type === 'NEW_ORDER' && orderId) {
      return `/orders/${orderId}`
    }
    
    // Client vérifié/modifié -> détails du client
    const customerId = getCustomerId()
    if (notif.type === 'CUSTOMER_VERIFIED' && customerId) {
      return `/clients/${customerId}`
    }
    
    // Nouveau client -> page clients avec highlight
    if ((notif.type === 'NEW_CUSTOMER' || notif.type === 'NEW_UNVERIFIED_CUSTOMER') && customerId) {
      return `/clients?highlight=${customerId}`
    }
    
    // Première connexion client -> page clients avec highlight
    if (notif.type === 'CUSTOMER_FIRST_LOGIN' && customerId) {
      return `/clients?highlight=${customerId}`
    }
    
    // Nouvel utilisateur -> page teams avec highlight
    const userId = getUserId()
    if (notif.type === 'NEW_USER' && userId) {
      return `/teams?highlight=${userId}`
    }
    
    // Si metadata contient les IDs
    if (notif.metadata) {
      if (notif.metadata.userId && notif.type === 'NEW_USER') {
        return `/teams?highlight=${notif.metadata.userId}`
      }
      if (notif.metadata.customerId && (notif.type === 'CUSTOMER_VERIFIED' || notif.type === 'NEW_CUSTOMER')) {
        return `/clients/${notif.metadata.customerId}`
      }
      if (notif.metadata.orderId && notif.type === 'NEW_ORDER') {
        return `/orders/${notif.metadata.orderId}`
      }
    }
    
    return null
  }

  const handleNotificationClick = (notif: NotificationItem) => {
    const link = getNotificationLink(notif)
    if (link) {
      // Fermer le menu immédiatement
      setOpen(false)
      
      // Marquer comme lu avant de rediriger
      if (!notif.read_at) {
        markAsRead.mutate(notif.id, {
          onSuccess: () => {
            router.push(link)
          }
        })
      } else {
        router.push(link)
      }
    }
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative border-2 border-border hover:border-primary/50 hover:bg-primary/5 transition-all"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 min-w-[20px] px-1.5 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-[10px] font-bold text-white flex items-center justify-center shadow-lg animate-pulse-subtle ring-2 ring-red-500/30">
              <span className="px-[2px]">{unreadCount}</span>
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications {isLoading && <Loader2 className="h-4 w-4 animate-spin inline ml-2" />}</span>
          <Link
            href="/notifications"
            className="text-xs text-primary hover:underline"
            prefetch={false}
          >
            Voir tout
          </Link>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <ScrollArea className="max-h-80">
          {unreadNotifications.length === 0 ? (
            <div className="py-6 text-sm text-muted-foreground text-center">
              Aucune notification
            </div>
          ) : (
            <div className="flex flex-col gap-2 py-1">
              {unreadNotifications.map((notif) => {
                const hasLink = getNotificationLink(notif) !== null
                return (
                  <DropdownMenuItem
                    key={notif.id}
                    className={`flex flex-col items-start gap-1 ${!notif.read_at ? 'bg-red-50/60' : ''} ${hasLink ? 'cursor-pointer' : ''}`}
                    onSelect={(e) => {
                      e.preventDefault()
                      if (hasLink) {
                        handleNotificationClick(notif)
                      }
                    }}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                        {!notif.read_at && (
                          <span className="h-2 w-2 rounded-full bg-red-500 inline-block" aria-hidden />
                        )}
                        {notif.title}
                      </span>
                      {notif.read_at ? (
                        <Check className="h-3.5 w-3.5 text-muted-foreground" />
                      ) : (
                        <button
                          type="button"
                          className="text-xs text-primary hover:underline disabled:text-muted-foreground cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            markAsRead.mutate(notif.id)
                          }}
                          disabled={markAsRead.isPending}
                        >
                          {markAsRead.isPending ? '...' : 'Marquer lu'}
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug">{notif.message}</p>
                    <span className="text-[11px] text-muted-foreground">
                      {formatDate((notif as any).created_at ?? (notif as any).createdAt)}
                    </span>
                  </DropdownMenuItem>
                )
              })}
            </div>
          )}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

