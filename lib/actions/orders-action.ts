import { apiRequest, type ActionResponse } from '@/lib/helpers'

export interface OrderItem {
  id: number
  orderId: number
  productId: number
  quantity: number
  amount: number
  price: number
  product: {
    id: number
    name: string
    price: number
    imgUrl: string | null
    categoryProduct?: {
      name: string
    }
  }
}

export interface Order {
  id: string
  orderNumber: string
  customer: string
  email: string
  date: string
  createdAt?: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total: number
  items: OrderItem[]
  deliveryMode: 'DELIVERY' | 'PICKUP'
}

export interface OrdersPaginationMeta {
  currentPage: number
  perPage: number
  total: number
  lastPage: number
  hasMorePages: boolean
}

export interface OrdersPaginatedResponse {
  data: Order[]
  meta: OrdersPaginationMeta
}

// Récupérer les commandes du client connecté (avec pagination côté serveur)
export async function getCustomerOrders(params?: {
  page?: number
  perPage?: number
}): Promise<ActionResponse<OrdersPaginatedResponse>> {
  try {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.perPage) queryParams.append('perPage', params.perPage.toString())

    const endpoint = `/mobile/orders${queryParams.toString() ? `?${queryParams.toString()}` : ''}`

    const response = await apiRequest<any>('GET', endpoint, undefined, { requireAuth: true })

    if (response.success && response.data) {
      // L'API mobile renvoie maintenant { success, message, data: [...], meta }
      const raw = response.data as any

      let ordersData: any[] = []
      let meta: OrdersPaginationMeta = {
        currentPage: params?.page || 1,
        perPage: params?.perPage || 10,
        total: 0,
        lastPage: 1,
        hasMorePages: false,
      }

      if (Array.isArray(raw)) {
        // Cas de compatibilité, si jamais l'API renvoie directement un tableau
        ordersData = raw
        meta.total = raw.length
      } else if (raw && typeof raw === 'object') {
        if (Array.isArray(raw.data)) {
          ordersData = raw.data
        } else if (raw.data && Array.isArray(raw.data.data)) {
          ordersData = raw.data.data
        }

        if (raw.meta) {
          meta = {
            currentPage: Number(raw.meta.currentPage ?? raw.meta.current_page ?? meta.currentPage),
            perPage: Number(raw.meta.perPage ?? raw.meta.per_page ?? meta.perPage),
            total: Number(raw.meta.total ?? meta.total),
            lastPage: Number(raw.meta.lastPage ?? raw.meta.last_page ?? meta.lastPage),
            hasMorePages: Boolean(raw.meta.hasMorePages ?? raw.meta.has_more_pages ?? raw.meta.hasMore ?? meta.hasMorePages),
          }
        }
      }

      // Mapper les données de l'API vers le format attendu par le frontend
      const mappedOrders: Order[] = ordersData.map((order: any) => ({
        id: order.id,
        orderNumber: order.orderNumber,
        customer: order.clientName || order.customer || '',
        email: order.clientEmail || order.email || '',
        date: order.createdAt || order.date || new Date().toISOString(),
        createdAt: order.createdAt,
        status: order.status || 'pending',
        total: order.total || 0,
        deliveryMode: order.deliveryMode || 'DELIVERY',
        items: (order.items || []).map((item: any) => ({
          id: parseInt(item.id) || 0,
          orderId: parseInt(order.id) || 0,
          productId: item.productId || 0,
          quantity: item.quantity || 0,
          amount: item.amount || 0,
          price: item.price || 0,
          product: {
            id: item.productId || 0,
            name: item.productName || item.product?.name || 'Produit inconnu',
            price: item.price || 0,
            imgUrl: item.productImageUrl || item.product?.imgUrl || null,
            categoryProduct: item.product?.categoryProduct || undefined,
          },
        })),
      }))

      return {
        success: true,
        data: {
          data: mappedOrders,
          meta,
        },
      }
    }

    console.error('Response error:', response)
    return { success: false, message: response.message || 'Erreur lors de la récupération des commandes' }
  } catch (error: any) {
    console.error('Erreur récupération commandes:', error)
    return {
      success: false,
      message: error.message || 'Erreur lors de la récupération des commandes',
    }
  }
}

// Récupérer une commande spécifique
export async function getOrderById(id: string): Promise<ActionResponse<Order>> {
  try {
    const response = await apiRequest<{ data: any }>('GET', `/mobile/orders/${id}`, undefined, { requireAuth: true })

    if (response.success && response.data) {
      const orderData = (response.data as any).data || response.data
      
      // Mapper les données de l'API vers le format attendu par le frontend
      const mappedOrder: Order = {
        id: orderData.id,
        orderNumber: orderData.orderNumber,
        customer: orderData.clientName || orderData.customer || '',
        email: orderData.clientEmail || orderData.email || '',
        date: orderData.createdAt || orderData.date || new Date().toISOString(),
        createdAt: orderData.createdAt,
        status: orderData.status || 'pending',
        total: orderData.total || 0,
        deliveryMode: orderData.deliveryMode || 'DELIVERY',
        items: (orderData.items || []).map((item: any) => ({
          id: parseInt(item.id) || 0,
          orderId: parseInt(orderData.id) || 0,
          productId: item.productId || 0,
          quantity: item.quantity || 0,
          amount: item.amount || 0,
          price: item.price || 0,
          product: {
            id: item.productId || 0,
            name: item.productName || item.product?.name || 'Produit inconnu',
            price: item.price || 0,
            imgUrl: item.productImageUrl || item.product?.imgUrl || null,
            categoryProduct: item.product?.categoryProduct || undefined
          }
        }))
      }

      return {
        success: true,
        data: mappedOrder
      }
    }

    return { success: false, message: response.message || 'Erreur lors de la récupération de la commande' }
  } catch (error: any) {
    console.error('Erreur récupération commande:', error)
    return {
      success: false,
      message: error.message || 'Erreur lors de la récupération de la commande',
    }
  }
}

// Interface pour créer une commande
export interface CreateOrderData {
  // customerId n'est plus nécessaire car le backend utilise le customer authentifié
  type: boolean
  deliveryMode: 'DELIVERY' | 'PICKUP'
  items: {
    productId: number
    quantity: number
  }[]
}

// Créer une nouvelle commande
export async function createOrder(data: CreateOrderData): Promise<ActionResponse<Order>> {
  try {
    const response = await apiRequest<{ data: Order }>('POST', '/mobile/orders', data, { requireAuth: true })

    if (response.success && response.data) {
      return {
        success: true,
        data: (response.data as any).data || response.data,
        message: 'Commande créée avec succès'
      }
    }

    return { success: false, message: response.message || 'Erreur lors de la création de la commande' }
  } catch (error: any) {
    console.error('Erreur création commande:', error)
    return {
      success: false,
      message: error.message || 'Erreur lors de la création de la commande',
    }
  }
}

