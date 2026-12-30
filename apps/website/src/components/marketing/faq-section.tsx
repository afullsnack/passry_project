import { SectionIntro } from '@/components/marketing/section-intro'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { faqs } from '@/lib/marketing-data'

export function FaqSection() {
  return (
    <section className="chapter-wash py-[72px] md:py-[216px]">
      <div className="wrap grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
        <SectionIntro
          eyebrow="FAQ"
          title="A few practical answers before you download."
          body="If a feature is still limited, the answer says so first."
        />
        <Accordion
          type="single"
          collapsible
          defaultValue="platforms"
          className="overflow-hidden rounded-[24px]"
        >
          {faqs.map((item) => (
            <AccordionItem
              key={item.value}
              value={item.value}
              className="mb-0.5 border-0 bg-stone px-6 last:mb-0"
            >
              <AccordionTrigger className="font-display py-4 text-[17px] leading-[1.06] tracking-[-0.018em] hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-[1.5] text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
