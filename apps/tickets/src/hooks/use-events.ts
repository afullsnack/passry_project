import { client } from "@/lib/api-client"

interface EventProps {
  orgId?: string
  eventId?: string
}

export function useEvents(props?: EventProps) {
  return {
    data: null as any[],
    isLoading: false,
    error: null as Error | null,
    refetch: async () => {
      const events = await client.tickets.list()
      return events
    },
  }
}

export function useSingleEvent(props?: EventProps) {
  return {
    data: null as any,
    isLoading: false,
    error: null as Error | null,
    refetch: async () => {
      if (!props?.eventId) throw new Error("No event ID")
      const event = await client.tickets.get(props.eventId)
      return event
    },
  }
}
