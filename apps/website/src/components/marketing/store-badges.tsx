import appStoreDownload from '@/assets/app-store-download.png?url'
import playStoreDownload from '@/assets/play-store-download.png?url'
import { cn } from '@/lib/utils'

export function StoreBadges({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-4', className)}>
      <a
        href="#download"
        className="inline-flex h-[52px] overflow-hidden rounded-[9px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <img
          src={playStoreDownload}
          alt="Download on Google Play"
          className="h-[52px] w-auto"
        />
      </a>
      <a
        href="#download"
        className="inline-flex h-[52px] overflow-hidden rounded-[9px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <img
          src={appStoreDownload}
          alt="Download on the App Store"
          className="h-[52px] w-auto"
        />
      </a>
    </div>
  )
}
