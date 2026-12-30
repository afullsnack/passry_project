import { MapPin } from 'lucide-react'
import appMock from '@/assets/app-mock-about.png?url'
import { SectionIntro } from '@/components/marketing/section-intro'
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

export function FeaturedEvents() {
  return (
    <section id="events" className="chapter-wash py-[72px] md:py-[216px]">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="Featured events"
            title="Tickets for nights already on the calendar."
            body="Each listing shows the date, the venue, and the ticket price before you open the pass. These cards are example events for the landing page."
          />
          <Button asChild variant="outline" className="h-[52px] w-fit rounded-full px-6">
            <a href="/discover">Browse all events</a>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredEvents.map((event) => (
            <Card key={event.id} className="gap-0 overflow-hidden rounded-[24px] border-border bg-card py-0 shadow-none">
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
      </div>
    </section>
  )
}
