import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type MotifProps = {
  className?: string
}

function Ink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('text-foreground', className)}
    >
      {children}
    </svg>
  )
}

export function TicketMotif({ className }: MotifProps) {
  return (
    <Ink className={className}>
      <path
        d="M10 20c0-3 2-5 5-5h34c3 0 5 2 5 5v6c-3 0-5 2-5 5s2 5 5 5v8c0 3-2 5-5 5H15c-3 0-5-2-5-5v-8c3 0 5-2 5-5s-2-5-5-5v-6Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M28 22v20" stroke="currentColor" strokeWidth="2" strokeDasharray="3 4" />
      <rect x="36" y="28" width="10" height="8" rx="1.5" fill="#06e9ed" />
    </Ink>
  )
}

export function BagMotif({ className }: MotifProps) {
  return (
    <Ink className={className}>
      <path
        d="M16 24h32l-3 26H19L16 24Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M24 24c0-6 3.5-10 8-10s8 4 8 10"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="36" r="3.5" fill="#06e9ed" />
    </Ink>
  )
}

export function MarketMotif({ className }: MotifProps) {
  return (
    <Ink className={className}>
      <path
        d="M12 46V30l10-8 10 12 10-16 10 10"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 50h40" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="42" cy="18" r="4" fill="#06e9ed" />
    </Ink>
  )
}

export function PhoneMotif({ className }: MotifProps) {
  return (
    <Ink className={className}>
      <rect
        x="20"
        y="8"
        width="24"
        height="48"
        rx="6"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path d="M28 14h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="26" y="24" width="12" height="8" rx="1.5" fill="#06e9ed" />
    </Ink>
  )
}

export function QrMotif({ className }: MotifProps) {
  return (
    <Ink className={className}>
      <rect x="12" y="12" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2.4" />
      <rect x="36" y="12" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2.4" />
      <rect x="12" y="36" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2.4" />
      <rect x="38" y="38" width="6" height="6" fill="#06e9ed" />
      <rect x="46" y="46" width="6" height="6" stroke="currentColor" strokeWidth="2" />
    </Ink>
  )
}

export function StarMotif({ className }: MotifProps) {
  return (
    <Ink className={className}>
      <path
        d="M32 10 37 24h15l-12 9 5 15-13-9-13 9 5-15-12-9h15L32 10Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="30" r="3" fill="#06e9ed" />
    </Ink>
  )
}

export function SketchApron() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[280px] overflow-hidden"
    >
      <TicketMotif className="absolute bottom-8 left-[-8px] size-[72px] -rotate-12" />
      <BagMotif className="absolute bottom-16 left-[12%] size-[54px] rotate-6" />
      <QrMotif className="absolute bottom-4 left-[22%] size-[46px] -rotate-3" />
      <PhoneMotif className="absolute right-[20%] bottom-10 size-[64px] rotate-8" />
      <MarketMotif className="absolute right-[8%] bottom-20 size-[70px] -rotate-6" />
      <StarMotif className="absolute right-[-6px] bottom-6 size-[88px] rotate-12" />
      <TicketMotif className="absolute bottom-24 left-[6%] hidden size-[42px] rotate-3 sm:block" />
      <BagMotif className="absolute right-[28%] bottom-2 hidden size-[48px] -rotate-8 md:block" />
    </div>
  )
}
