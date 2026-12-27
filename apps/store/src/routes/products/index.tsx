import { createFileRoute, Link } from '@tanstack/react-router'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/products')({
  loader: async ({ search }) => {
    const marketId = (search as any)?.marketId
    const searchTerm = (search as any)?.search
    const products = await client.store.products({
      marketId,
      search: searchTerm,
    })
    return products
  },
  component: RouteComponent,
})

function RouteComponent() {
  const products = Route.useLoaderData() as any[]

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
        <h1 className="text-2xl lg:text-3xl font-extrabold">Products</h1>
        <div className="grid gap-4.5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product: any) => (
            <div key={product.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="font-semibold">{product.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
              <p className="font-medium mt-2">${product.basePrice} {product.currency}</p>
              <Link to={`/products/${product.slug}`} className="text-sm text-primary underline">
                View details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
