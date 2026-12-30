import { SectionIntro } from '@/components/marketing/section-intro'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardFooter, CardHeader } from '@/components/ui/card'
import { testimonials } from '@/lib/marketing-data'

export function Testimonials() {
  return (
    <section className="py-[72px] md:py-[216px]">
      <div className="wrap flex flex-col gap-10">
        <SectionIntro
          eyebrow="From people using the pass"
          title="Short notes, wonderful moments."
          body="These quotes describe ordinary moments: scanning a pass, selling beside a show, and reading a live price."
          align="center"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card
              key={item.name}
              className="rounded-[24px] border-border bg-stone shadow-none"
            >
              <CardHeader>
                <p className="border-l border-olive pl-4 text-[15px] leading-[1.65] text-muted-foreground">
                  {item.quote}
                </p>
              </CardHeader>
              <CardFooter className="gap-3">
                <Avatar>
                  <AvatarFallback>
                    {item.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-[14px] font-medium">{item.name}</p>
                  <p className="text-[13px] text-muted-foreground">{item.role}</p>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
