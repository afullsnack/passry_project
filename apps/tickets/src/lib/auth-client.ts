import { env } from "@/env"

export interface SessionData {
  user: {
    id: string
    name: string
    email: string
    accountType: string
    image?: string
  }
  session: {
    id: string
    token: string
    expiresAt: number
  }
}

export const authClient = {
  useSession: () => {
    // Placeholder: in a full implementation, this would use Better Auth client
    // For now, return a reactive session from localStorage or context
    return { data: null as SessionData | null, isPending: false }
  },
  signOut: async () => {
    // Placeholder
    return { error: null }
  },
}
