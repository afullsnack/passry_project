import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-2xl font-bold">Passry Store</h1>
      <p className="mt-4 text-muted-foreground">
        Ecommerce storefront with China / Local / Global market separation.
      </p>
      <div className="mt-6 flex gap-4">
        <Link to="/markets/china" className="px-4 py-2 bg-primary text-primary-foreground rounded-md">
          China Market
        </Link>
        <Link to="/markets/local" className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md">
          Local Market
        </Link>
        <Link to="/markets/global" className="px-4 py-2 bg-primary text-primary-foreground rounded-md">
          Global Market
        </Link>
      </div>
    </div>
  )
}
