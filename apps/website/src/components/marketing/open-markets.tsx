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
import { Separator } from '@/components/ui/separator'
import { openMarkets } from '@/lib/marketing-data'

export function OpenMarkets() {
  return (
    <section id="markets" className="night-field py-[72px] text-[#eef8f8] md:py-[216px]">
      <div className="wrap flex flex-col gap-10">
        <SectionIntro
          eyebrow="Open markets"
          title="Live events, with the numbers still moving."
          body="Each open market lists volume, the count of bets, and the estimated payout while the event is underway. Sample markets are shown here for the landing page."
          className="[&_h2]:text-[#eef8f8] [&_p]:text-[#b7d4d6]"
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {openMarkets.map((market) => (
            <Card
              key={market.id}
              className="rounded-[24px] border-white/10 bg-[#0c1c1e] text-[#eef8f8] shadow-none"
            >
              <CardHeader className="gap-3">
                <div className="flex items-center justify-between gap-3">
                  <Badge className="bg-lemon text-accent-foreground">
                    {market.status}
                  </Badge>
                  <p className="text-[13px] text-[#b7d4d6]">{market.event}</p>
                </div>
                <CardTitle className="font-display text-[22px] leading-[1.2] font-medium">
                  {market.question}
                </CardTitle>
                <CardDescription className="text-[#b7d4d6]">
                  Estimated payout {market.payout}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[18px] bg-[#143033] p-4">
                    <p className="text-[13px] text-[#b7d4d6]">Yes</p>
                    <p className="font-display mt-2 text-[28px] tracking-[-0.04em]">
                      {market.yesPrice}
                    </p>
                  </div>
                  <div className="rounded-[18px] bg-[#143033] p-4">
                    <p className="text-[13px] text-[#b7d4d6]">No</p>
                    <p className="font-display mt-2 text-[28px] tracking-[-0.04em]">
                      {market.noPrice}
                    </p>
                  </div>
                </div>
                <Separator className="bg-white/10" />
                <dl className="grid grid-cols-2 gap-3 text-[14px]">
                  <div>
                    <dt className="text-[#b7d4d6]">Volume</dt>
                    <dd className="mt-1 font-medium">{market.volume}</dd>
                  </div>
                  <div>
                    <dt className="text-[#b7d4d6]">Bets</dt>
                    <dd className="mt-1 font-medium">{market.bets}</dd>
                  </div>
                </dl>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full bg-lemon text-accent-foreground hover:bg-lemon/90">
                  View market
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
