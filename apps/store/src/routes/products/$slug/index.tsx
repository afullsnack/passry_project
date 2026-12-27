import { createFileRoute, useParams, Link } from '@tanstack/react-router'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/products/$slug')({
  loader: async ({ params }) => {
    const product = await client.store.getProduct(params.slug)
    return product
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { slug } = useParams({ from: '/products/$slug' })
  const product = Route.useLoaderData() as any

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
        <div className="flex items-center justify-between">
          <Link to="/products" className="text-sm text-muted-foreground">← Back</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h1 className="text-2xl lg:text-3xl font-extrabold">{product?.title}</h1>
            <p className="text-muted-foreground">{product?.sku}</p>
            <p className="mt-4 text-lg font-medium">${product?.basePrice} {product?.currency}</p>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <p className="text-sm">{product?.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
