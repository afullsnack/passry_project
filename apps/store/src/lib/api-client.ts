import { env } from "@/env"

const API_URL = env.VITE_API_URL

export async function fetchCore<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    credentials: "include",
    ...options,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Unknown error" }))
    throw new Error(error.message || `API error: ${response.status}`)
  }

  return response.json()
}

export const client = {
  store: {
    products: (params?: {
      marketId?: string
      categoryId?: string
      merchantId?: string
      status?: string
      search?: string
    }) => {
      const searchParams = new URLSearchParams()
      if (params?.marketId) searchParams.set("marketId", params.marketId)
      if (params?.categoryId) searchParams.set("categoryId", params.categoryId)
      if (params?.merchantId) searchParams.set("merchantId", params.merchantId)
      if (params?.status) searchParams.set("status", params.status)
      if (params?.search) searchParams.set("search", params.search)
      const query = searchParams.toString() ? `?${searchParams.toString()}` : ""
      return fetchCore<any[]>(`/store/products${query}`)
    },
    getProduct: (id: string) =>
      fetchCore<any>(`/store/products/${id}`),
    markets: () => fetchCore<any[]>("/store/markets"),
    getMarket: (code: string) => fetchCore<any>(`/store/markets/${code}`),
    merchants: (marketId?: string) => {
      const query = marketId ? `?marketId=${marketId}` : ""
      return fetchCore<any[]>(`/store/merchants${query}`)
    },
    categories: (marketId?: string) => {
      const query = marketId ? `?marketId=${marketId}` : ""
      return fetchCore<any[]>(`/store/categories${query}`)
    },
    variants: (productId: string) =>
      fetchCore<any[]>(`/store/products/${productId}/variants`),
    collections: (marketId?: string) => {
      const query = marketId ? `?marketId=${marketId}` : ""
      return fetchCore<any[]>(`/store/collections${query}`)
    },
    getCollection: (id: string) =>
      fetchCore<any>(`/store/collections/${id}`),
  },
  commerce: {
    getCart: (userId: string) =>
      fetchCore<any>(`/commerce/carts/${userId}`),
    createCart: (userId: string, marketId: string) =>
      fetchCore<any>("/commerce/carts", {
        method: "POST",
        body: JSON.stringify({ userId, marketId }),
      }),
    addToCart: (cartId: string, productId: string, quantity?: number, variantId?: string) =>
      fetchCore<any>(`/commerce/carts/${cartId}/items`, {
        method: "POST",
        body: JSON.stringify({ productId, quantity, variantId }),
      }),
    removeFromCart: (cartItemId: string) =>
      fetchCore<any>(`/commerce/cart-items/${cartItemId}`, {
        method: "DELETE",
      }),
    createOrder: (data: {
      userId: string
      marketId: string
      total: number
      currency?: string
      items: Array<{ productId: string; variantId?: string; quantity: number; price: number }>
    }) =>
      fetchCore<any>("/commerce/orders", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    getOrders: (userId: string) =>
      fetchCore<any[]>(`/commerce/orders/${userId}`),
    getOrder: (orderId: string) =>
      fetchCore<any>(`/commerce/orders/${orderId}/details`),
  },
}
