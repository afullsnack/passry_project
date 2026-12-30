import appMock from '@/assets/app-mock-about.png?url'
import { StoreBadges } from '@/components/marketing/store-badges'
import { SectionIntro } from '@/components/marketing/section-intro'

export function DownloadApp() {
  return (
    <section id="download" className="py-[72px] md:py-[116px]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-[57.6px]">
        <div className="flex flex-col gap-6">
          <SectionIntro
            eyebrow="Download"
            title="Keep tickets, stores, and live markets in your pocket."
            body="Install the app, create an account, and open the pass when you need it."
          />
          <StoreBadges className="justify-start" />
        </div>
        <div className="device-rim mx-auto w-[min(280px,78vw)]">
          <div className="overflow-hidden rounded-[46px] bg-card">
            <img
              src={appMock}
              alt="Passry event cards inside the mobile app"
              className="w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
