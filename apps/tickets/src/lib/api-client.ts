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
  auth: {
    signup: (data: { name: string; email: string; password: string }) =>
      fetchCore<{ userId: string }>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    login: (data: { email: string; password: string }) =>
      fetchCore<{ user: any }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    signout: (sessionToken: string) =>
      fetchCore<{ status: string }>("/auth/signout", {
        method: "POST",
        body: JSON.stringify({ sessionToken }),
      }),
    session: () => fetchCore<{ status: string }>("/auth/session"),
  },
  tickets: {
    list: () => fetchCore<any[]>("/tickets"),
    get: (id: string) => fetchCore<any>(`/tickets/${id}`),
    create: (data: {
      name: string; price: number; quantity: number; eventId: string; orgId: string;
      saleStart?: string; saleEnd?: string; isFree?: boolean;
      imageKey?: string; imageUrl?: string;
    }) => fetchCore<any>("/tickets", {
      method: "POST",
      body: JSON.stringify(data),
    }),
    getByEvent: (eventId: string) => fetchCore<any[]>(`/tickets/events/${eventId}`),
  },
}
