import { createFileRoute, useParams } from '@tanstack/react-router'
import { Button } from '@passry/ui'
import { Loader2Icon } from 'lucide-react'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/_authed/events/$id')({
  component: RouteComponent,
})

async function loadEvent(id: string) {
  const event = await client.tickets.get(id)
  return event
}

function RouteComponent() {
  const { id } = useParams({ from: '/_authed/events/$id' })

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <div className="w-full flex-col justify-start gap-6 px-4 lg:px-6">
          <h1 className="text-2xl lg:text-3xl font-extrabold">Event Details</h1>
          <div className="flex flex-col items-center justify-center h-64">
            <Loader2Icon className="size-6 animate-spin" />
            <p>Loading event {id}...</p>
          </div>
          <Button onClick={async () => {
            const event = await loadEvent(id)
            console.log('Event', event)
          }}>Refresh</Button>
        </div>
      </div>
    </div>
  )
}
