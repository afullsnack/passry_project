import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@passry/ui'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/cart')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
        <h1 className="text-2xl lg:text-3xl font-extrabold">Shopping Cart</h1>
        <div className="border rounded-lg p-6">
          <p className="text-muted-foreground">Your cart is empty.</p>
          <Button to="/products">Browse Products</Button>
        </div>
      </div>
    </div>
  )
}
