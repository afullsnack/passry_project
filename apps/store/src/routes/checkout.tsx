import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@passry/ui'

export const Route = createFileRoute('/checkout')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
        <h1 className="text-2xl lg:text-3xl font-extrabold">Checkout</h1>
        <div className="border rounded-lg p-6 max-w-md">
          <p className="text-muted-foreground">
            Payment provider integration is not yet implemented.
          </p>
          <p className="text-sm text-muted-foreground">
            Placeholder checkout flow — orders will be created via packages/core.
          </p>
          <Button to="/cart" className="w-full">
            Back to Cart
          </Button>
        </div>
      </div>
    </div>
  )
}
