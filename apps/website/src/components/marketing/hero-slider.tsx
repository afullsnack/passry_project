'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import appMock from '@/assets/app-mock-about.png?url'
import howItWorks from '@/assets/how-passry-works.png?url'
import heroPhone from '@/assets/Passry_Hero.gif?url'
import dancingPeople from "@/assets/hero-slider/dancing-people.svg"
import { StoreBadges } from '@/components/marketing/store-badges'
import { SketchApron } from '@/components/marketing/sketchbook'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { CarouselApi } from '@/components/ui/carousel'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { cn } from '@/lib/utils'

const slides = [
  {
    id: 'ticketing',
    stub: 'Tickets',
    eyebrow: 'Ticketing',
    title: 'Keep the pass on the phone.',
    quiet: 'Scan it at the gate.',
    body: 'Find the event, get the ticket, scan the QR code when you arrive. One app, one pass, all access.',
    metricLabel: 'Tickets issued tonight',
    metric: '1,842',
    image: dancingPeople,
    imageAlt: 'Passry event listing on a phone',
  },
  {
    id: 'storefront',
    stub: 'Store',
    eyebrow: 'Storefront',
    title: 'Launch your store.',
    quiet: 'Your products meet visibility.',
    body: 'Quality products from verified merchants. Sourced from Local, Chinese, and Global merchants.',
    metricLabel: 'Open merchant storefront',
    metric: '36',
    image: howItWorks,
    imageAlt: 'Passry app screens for events and organizers',
  },
  {
    id: 'markets',
    stub: 'Markets',
    eyebrow: 'Prediction markets',
    title: 'Read the live market.',
    quiet: 'Then take a side.',
    body: 'Pick a side in open markets. Read the trends, expected payouts while the event is still running.',
    metricLabel: 'Live market volume',
    metric: '₦7.8m',
    image: heroPhone,
    imageAlt: 'Passry mobile app welcome screen',
  },
] as const

export function HeroSlider() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return

    const onSelect = () => setCurrent(api.selectedScrollSnap())
    onSelect()
    api.on('select', onSelect)
    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  useEffect(() => {
    if (!api) return
    const timer = window.setInterval(() => {
      api.scrollNext()
    }, 12500)
    return () => window.clearInterval(timer)
  }, [api])

  return (
    <section className="relative overflow-hidden pt-[112px] pb-10">
      <div className="wrap relative z-10 flex flex-col items-center text-center">
        <p className="mb-4 flex items-center gap-2 text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
          <span className="size-1.5 rounded-full bg-lemon" />
          One app, all access
        </p>
        <h1 className="font-display max-w-[16ch] text-[clamp(36px,6vw,58px)] leading-[1.06] tracking-[-0.022em]">
          <span className="mt-1 block text-muted-foreground text-balance">One pass to</span>
          Events, Stores, and <br/>Live Markets.
        </h1>
        <p className="mt-4 max-w-[477px] text-[clamp(16px,1.4vw,18px)] leading-normal text-muted-foreground text-balance">
          Find an event, get a ticket, browse products, or take a
          position in a prediction market.<br/> All in one app.
        </p>
				<div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
					{/*App download store badges*/}
          <StoreBadges />
          <Button
            asChild
            variant="outline"
            className="h-[52px] rounded-full px-6 text-[15px] font-medium flex gap-3"
          >
            <a href="#events">
              See featured events
              <ArrowRight data-icon="inline-end" className='size-4' />
            </a>
          </Button>
        </div>
        {/*<p className="mt-4 text-[14px] text-muted-foreground">
          Android is available now. iOS is not yet listed.
        </p>*/}
      </div>

      <div className="relative z-10 mx-auto mt-12 w-full px-2">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: 'center' }}
          className="w-full"
        >
          <CarouselContent className="-ml-3">
            {slides.map((slide, index) => (
              <CarouselItem
                key={slide.id}
                className="basis-full pl-3 md:basis-[78%] lg:basis-[70%]"
              >
                <article
                  className={cn(
                    'grid overflow-hidden rounded-[24px] bg-stone pb-12 grid-cols-[88px_1fr] md:grid-cols-none',
                    index === current ? 'opacity-100' : 'opacity-60',
                  )}
                >
                  {/*<div className="flex items-center justify-center border-b border-dashed border-foreground/20 bg-mist px-3 py-3 md:border-r md:border-b-0">
                    <p className="font-display text-[13px] tracking-[0.18em] uppercase md:[writing-mode:vertical-rl] md:rotate-180">
                      {slide.stub}
                    </p>
                  </div>*/}
                  <div className="grid gap-6 p-5 md:grid-cols-[1fr_220px] md:p-7 lg:grid-cols-[1fr_260px]">
                    <div className="flex flex-col gap-4 text-left">
                      <Badge variant="secondary">{slide.eyebrow}</Badge>
                      <h2 className="font-display text-[clamp(28px,3vw,40px)] leading-[1.02] tracking-[-0.03em]">
                        {slide.title}<br/>
                        <span className="text-muted-foreground">{slide.quiet}</span>
                      </h2>
                      <p className="max-w-md text-[15px] leading-[1.6] text-muted-foreground">
                        {slide.body}
											</p>
                    </div>
                    <div className="mx-auto w-full">
                      <div className="overflow-hidden rounded-lg bg-card">
                        <img
                          src={slide.image}
                          alt={slide.imageAlt}
                          className="aspect-[4/3] w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/*<CarouselPrevious className="top-auto bottom-3 left-3 size-10 translate-y-0 rounded-full md:bottom-4 md:left-4" />
          <CarouselNext className="top-auto right-3 bottom-3 size-10 translate-y-0 rounded-full md:right-4 md:bottom-4" />*/}
        </Carousel>

        {/*<div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {slides.map((slide, index) => (
            <Button
              key={slide.id}
              type="button"
              variant={index === current ? 'default' : 'outline'}
              className="h-10 rounded-full px-4"
              onClick={() => api?.scrollTo(index)}
            >
              {slide.stub}
            </Button>
          ))}
        </div>*/}
			</div>

			<div className="mt-20" />

      <SketchApron />
    </section>
  )
}
