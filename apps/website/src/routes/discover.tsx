import { MapPin } from 'lucide-react'
import { createFileRoute, useSearch } from '@tanstack/react-router'
import { z } from 'zod'
import appMock from '@/assets/app-mock-about.png?url'
import { Masthead } from '@/components/marketing/masthead'
import { SiteFooter } from '@/components/marketing/closing'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { featuredEvents } from '@/lib/marketing-data'
import { seo } from '@/lib/utils'

export const Route = createFileRoute('/discover')({
  head: () => ({
    meta: [
      ...seo({
        title: 'Discover events',
        description: 'Explore upcoming events and discover new experiences.',
      }),
    ],
  }),
  component: RouteComponent,
  validateSearch: z.object({
    q: z.string().min(1).optional(),
    filter: z
      .object({
        limit: z.number().min(1).max(100).default(10),
        offset: z.number().min(0).default(0),
        sort: z.enum(['asc', 'desc']).default('asc'),
        order: z.enum(['id', 'title', 'location', 'price']).default('id'),
      })
      .optional(),
  }),
})

function RouteComponent() {
  const { q } = useSearch({ from: '/discover' })

  return (
    <div className="min-h-screen text-foreground">
      <Masthead />
      <main className="wrap pt-[112px] pb-20">
        <p className="mb-3.5 flex items-center gap-3 text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
          <span className="h-px w-8 bg-border" />
          Discover
        </p>
        <h1 className="font-display max-w-[16ch] text-[clamp(32px,4.1vw,52px)] leading-[1.02] tracking-[-0.028em]">
          Upcoming events and their tickets.
        </h1>
        <p className="mt-4 max-w-xl text-[clamp(15px,1.25vw,17px)] leading-[1.65] text-muted-foreground">
          {q
            ? `Showing example listings for “${q}”.`
            : 'These cards are example events for the marketing site. Each listing shows the date, venue, and ticket price.'}
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {featuredEvents.map((event) => (
            <Card
              key={event.id}
              className="gap-0 overflow-hidden rounded-[24px] border-border bg-card py-0 shadow-none"
            >
              <div className="relative h-44 overflow-hidden bg-mist">
                <img
                  src={appMock}
                  alt=""
                  className="h-full w-full object-cover object-top opacity-90"
                />
                <Badge className="absolute top-4 left-4" variant="secondary">
                  {event.category}
                </Badge>
              </div>
              <CardHeader className="gap-2 px-5 pt-5">
                <CardTitle className="font-display text-[22px] leading-[1.2] font-medium">
                  {event.title}
                </CardTitle>
                <CardDescription className="text-[15px] leading-[1.5]">
                  {event.date}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 px-5 pt-3 text-[14px] text-muted-foreground">
                <p className="flex items-center gap-2">
                  <MapPin />
                  {event.venue}
                </p>
                <p>{event.ticketsLeft}</p>
              </CardContent>
              <CardFooter className="justify-between px-5 pt-4 pb-5">
                <p className="font-display text-[22px] tracking-[-0.03em]">
                  {event.price}
                </p>
                <Button className="rounded-full">Get ticket</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
