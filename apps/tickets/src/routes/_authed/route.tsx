import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-1 flex-col">
      <nav className="border-b px-4 py-3 bg-muted">
        <div className="flex items-center gap-4">
          <a href="/" className="font-semibold">Passry Tickets</a>
          <a href="/events" className="text-sm hover:underline">Events</a>
        </div>
      </nav>
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  )
}
