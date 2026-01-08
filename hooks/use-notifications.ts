import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export type NotificationItem = {
  id: number
  type: string
  title: string
  message: string
  read_at?: string | null
  readAt?: string | null
  created_at?: string
  createdAt?: string
  order_id?: number | null
  orderId?: number | null
  customer_id?: number | null
  customerId?: number | null
  user_id?: number | null
  userId?: number | null
  metadata?: any
}

type NotificationResponse = {
  data: NotificationItem[]
  meta: {
    currentPage: number
    perPage: number
    total: number
    lastPage: number
    hasMorePages: boolean
  }
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333/api'

function getClientToken() {
  if (typeof document === 'undefined') return null
  const match = document.cookie
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('auth_token_client='))
  if (!match) return null
  return decodeURIComponent(match.split('=')[1])
}

async function fetchNotifications(params?: { page?: number; perPage?: number; unreadOnly?: boolean }) {
  const search = new URLSearchParams()
  search.set('perPage', String(params?.perPage ?? 10))
  if (params?.page) search.set('page', String(params.page))
  if (params?.unreadOnly) search.set('unread', 'true')

  const token = getClientToken()
  const headers: Record<string, string> = {}
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API_URL}/notifications?${search.toString()}`, {
    credentials: 'include',
    headers,
  })
  if (!res.ok) {
    throw new Error('Erreur lors de la récupération des notifications')
  }
  const json = (await res.json()) as NotificationResponse
  return json
}

type NotificationOptions = { page?: number; perPage?: number; unreadOnly?: boolean }

export function useNotificationsPolling(options?: NotificationOptions) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['notifications', 'staff', options],
    queryFn: () => fetchNotifications(options),
    refetchInterval: 5000,
    refetchIntervalInBackground: true,
    staleTime: 2000,
  })

  const markAsRead = useMutation({
    mutationFn: async (id: number) => {
      const token = getClientToken()
      const headers: Record<string, string> = {}
      if (token) headers['Authorization'] = `Bearer ${token}`

      const res = await fetch(`${API_URL}/notifications/${id}/read`, {
        method: 'POST',
        credentials: 'include',
        headers,
      })
      if (!res.ok) throw new Error('Erreur lors du marquage comme lu')
      return res.json()
    },
    onSuccess: (_data, id) => {
      // Optimistic update: retirer la notif des listes ou la marquer lue
      queryClient.setQueriesData<{ data: any[]; meta: any }>(
        { predicate: (q) => Array.isArray(q.queryKey) && q.queryKey[0] === 'notifications' },
        (old) => {
          if (!old) return old
          const updated = old.data.map((n) =>
            n.id === id
              ? {
                  ...n,
                  read_at: n.read_at ?? new Date().toISOString(),
                  readAt: n.readAt ?? new Date().toISOString(),
                }
              : n
          )
          return { ...old, data: updated }
        }
      )
      // Puis revalidation pour rester synchro
      queryClient.invalidateQueries({
        predicate: (q) => Array.isArray(q.queryKey) && q.queryKey[0] === 'notifications',
      })
    },
  })

  const unreadCount =
    query.data?.data.filter(
      (n: any) => (n.read_at ?? n.readAt ?? null) === null
    ).length ?? 0

  return {
    ...query,
    unreadCount,
    markAsRead,
  }
}



