import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/markets')({
  component: RouteComponent,
})

const MARKETS = [
  { code: 'china', name: 'China', description: 'Products from China by Chinese merchants' },
  { code: 'local', name: 'Local', description: 'Locally sourced products' },
  { code: 'global', name: 'Global', description: 'Products from everywhere including China and Local vendors' },
]

function RouteComponent() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
        <h1 className="text-2xl lg:text-3xl font-extrabold">Markets</h1>
        <p className="text-muted-foreground">Shop by market region</p>
        <div className="grid gap-4 md:grid-cols-3">
          {MARKETS.map((market) => (
            <a
              key={market.code}
              href={`/markets/${market.code}`}
              className="border rounded-lg p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-semibold">{market.name}</h3>
              <p className="text-sm text-muted-foreground">{market.description}</p>
            </a>
          ))}
        </div>
        <Outlet />
      </div>
    </div>
  )
}
