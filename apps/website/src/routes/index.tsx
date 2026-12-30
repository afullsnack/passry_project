import { createFileRoute } from '@tanstack/react-router'
import { Closing, SiteFooter } from '@/components/marketing/closing'
import { DownloadApp } from '@/components/marketing/download-app'
import { FaqSection } from '@/components/marketing/faq-section'
import { FeaturedEvents } from '@/components/marketing/featured-events'
import { FeaturedProducts } from '@/components/marketing/featured-products'
import { HeroSlider } from '@/components/marketing/hero-slider'
import { HowItWorks } from '@/components/marketing/how-it-works'
import { Masthead } from '@/components/marketing/masthead'
import { Newsletter } from '@/components/marketing/newsletter'
import { OpenMarkets } from '@/components/marketing/open-markets'
import { Testimonials } from '@/components/marketing/testimonials'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Masthead />
      <main>
        <HeroSlider />
        <FeaturedEvents />
        <FeaturedProducts />
        <OpenMarkets />
        <HowItWorks />
        <Testimonials />
        <FaqSection />
        <DownloadApp />
        <Newsletter />
        <Closing />
      </main>
      <SiteFooter />
    </div>
  )
}
