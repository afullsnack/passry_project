import { createFileRoute } from '@tanstack/react-router'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/markets/china')({
  loader: async () => {
    const products = await client.store.products({ marketId: 'china' })
    return products
  },
  component: RouteComponent,
})

function RouteComponent() {
  const products = Route.useLoaderData() as any[]

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl lg:text-3xl font-extrabold">China Market</h1>
        </div>
        <p className="text-muted-foreground">
          Products from China by Chinese merchants
        </p>
        <div className="grid gap-4.5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product: any) => (
            <div key={product.id} className="border rounded-lg p-4">
              <h3 className="font-semibold">{product.title}</h3>
              <p className="text-sm text-muted-foreground">{product.description}</p>
              <p className="font-medium">${product.basePrice} {product.currency}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
