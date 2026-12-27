import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-2xl font-bold">Passry Tickets</h1>
      <p className="mt-4 text-muted-foreground">
        Event ticketing platform — migrated from passry_web.
      </p>
      <div className="mt-6 flex gap-4">
        <Link to="/events" className="px-4 py-2 bg-primary text-primary-foreground rounded-md">
          Browse Events
        </Link>
      </div>
    </div>
  )
}
