import LogoTextMark from '@/assets/PASSRY_Logo_TextMark.svg?url'
import PASSRYPolicy from '@/assets/PASSRY_Privacy_Policy.pdf?url'
import { StoreBadges } from '@/components/marketing/store-badges'
import { Separator } from '@/components/ui/separator'

export function Closing() {
  return (
    <section className="px-5 pt-[96px] pb-[168px] text-center">
      <h2 className="font-display mx-auto max-w-[16ch] text-[clamp(32px,5vw,50px)] leading-[1.06] tracking-[-0.018em]">
        Download the app, then open your first pass.
      </h2>
      <div className="mt-8">
        <StoreBadges />
      </div>
      <p className="mt-4 text-[14px] text-muted-foreground">
        Available on Android on and iOS.
      </p>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8 text-[14px] text-muted-foreground">
      <div className="wrap flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <img src={LogoTextMark} alt="Passry" className="h-8 w-28 object-contain object-left" />
          <p>© 2026 Passry LLC. All rights reserved.</p>
        </div>
        <Separator />
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {/*<a href="#events" className="hover:underline">
            Events
          </a>
          <a href="#store" className="hover:underline">
            Store
          </a>
          <a href="#markets" className="hover:underline">
            Markets
          </a>
          <a href="#download" className="hover:underline">
            Download
          </a>*/}
          <a href={PASSRYPolicy} className="hover:underline">
            Privacy Policy
          </a>
          <a
            href="https://www.instagram.com/passryapp"
            className="hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://x.com/passryapp"
            className="hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  )
}
