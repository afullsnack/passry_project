import { SectionIntro } from '@/components/marketing/section-intro'
import { BagMotif } from '@/components/marketing/sketchbook'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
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
import { featuredProducts } from '@/lib/marketing-data'

export function FeaturedProducts() {
  return (
    <section id="store" className="py-[72px] md:py-[216px]">
      <div className="wrap flex flex-col gap-10">
        <SectionIntro
          eyebrow="Featured products"
          title="Merchant stalls, listed with the goods."
          body="Each product names the merchant and the market it belongs to. Local, China, and global listings stay labeled so you know which stall you are opening."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProducts.map((product) => (
            <Card
              key={product.id}
              className="rounded-[24px] border-border bg-card shadow-none"
            >
              <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-4">
                <div className="flex size-16 items-center justify-center rounded-[18px] bg-stone">
                  <BagMotif className="size-10" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{product.market}</Badge>
                    <Badge variant="secondary">{product.merchant}</Badge>
                  </div>
                  <CardTitle className="font-display text-[22px] leading-[1.2] font-medium">
                    {product.name}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <CardDescription className="text-[15px] leading-[1.55]">
                  {product.detail}
                </CardDescription>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {product.merchant
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-[14px] font-medium">{product.merchant}</p>
                    <p className="text-[13px] text-muted-foreground">
                      {product.market} market
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-between">
                <p className="font-display text-[22px] tracking-[-0.03em]">
                  {product.price}
                </p>
                <Button variant="outline" className="rounded-full">
                  View product
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
