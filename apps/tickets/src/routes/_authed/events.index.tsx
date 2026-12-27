import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@passry/ui'
import { AlertCircleIcon } from 'lucide-react'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/_authed/events/')({
  component: RouteComponent,
})

async function loadEvents() {
  const events = await client.tickets.list()
  return events
}

function RouteComponent() {
  return (
    <div className="flex flex-col gap-4 overflow-auto px-4 lg:px-6">
      <div className="overflow-hidden rounded-lg grid gap-4.5 border p-3 lg:grid-cols-4 md:grid-cols-3 grid-cols-1">
        <h1>Loading events...</h1>
        <Button onClick={async () => {
          const events = await loadEvents()
          console.log('Events', events)
        }}>Refresh</Button>
      </div>
    </div>
  )
}
