import howItWorks from '@/assets/how-passry-works.png?url'
import { SectionIntro } from '@/components/marketing/section-intro'

const steps = [
  {
    title: 'Download the app',
    body: 'Install Passry on Android. The iOS listing is not yet available.',
  },
  {
    title: 'Create an account',
    body: 'Sign up as an attendee, organizer, or merchant, or switch between all 3, no limits.',
  },
  {
    title: 'Buy, sell, or take a position',
    body: 'Open a ticket, check out a product, or enter a live market from the same app.',
  },
] as const

export function HowItWorks() {
  return (
    <section className="chapter-wash py-[72px] md:py-[216px]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[353px_1fr] lg:gap-[112px]">
        <div className="flex flex-col gap-8">
          <SectionIntro
            eyebrow="How it works"
            title="Three steps, then the pass is yours."
            body="The order stays the same whether you came for a ticket, a product, or live markets."
          />
          <ol className="flex flex-col gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-display mt-0.5 text-[18px] text-olive">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-[17px] leading-[1.06] tracking-[-0.018em]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[1.5] text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="device-rim mx-auto w-[min(312px,80vw)]">
          <div className="overflow-hidden rounded-[46px] bg-card">
            <img
              src={howItWorks}
              alt="Passry app screens showing events and organizers"
              className="w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
