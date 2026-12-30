import { cn } from '@/lib/utils'

export function SectionIntro({
  eyebrow,
  title,
  body,
  align = 'left',
  className,
}: {
  eyebrow: string
  title: string
  body: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex max-w-xl flex-col gap-3.5',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p className="flex items-center gap-3 text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
        <span className="h-px w-8 bg-border" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(32px,4.1vw,52px)] leading-[1.02] tracking-[-0.028em]">
        {title}
      </h2>
      <p className="text-[clamp(15px,1.25vw,17px)] leading-[1.65] text-muted-foreground">
        {body}
      </p>
    </div>
  )
}
