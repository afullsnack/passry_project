'use client'

import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu } from 'lucide-react'
import LogoMark from '@/assets/PASSRY_Logo_TextMark.svg?url'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const links = [
  { href: '#events', label: 'Events' },
  { href: '#store', label: 'Store' },
  { href: '#markets', label: 'Markets' },
  { href: '#download', label: 'Download' },
] as const

export function Masthead() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[68px] border-b border-border/70 bg-background/66 backdrop-blur-[14px] backdrop-saturate-150 transition-[background-color,border-color] duration-300">
      <div className="wrap flex h-full items-center justify-between gap-4">
        <Link to="/" aria-label="Passry home" className="flex items-center gap-2">
          <img src={LogoMark} alt="" className="size-16 object-contain" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-foreground hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="rounded-full" />
          <Button asChild className="hidden h-10 rounded-full px-5 md:inline-flex">
            <a href="#download">Get the app</a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full md:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <SheetHeader>
								<SheetTitle>
									<img src={LogoMark} alt="passry text logo" className="size-16 object-contain" />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 px-4" aria-label="Mobile">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[15px] font-medium"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <Button asChild className="mt-2 h-[52px] rounded-full">
                  <a href="#download" onClick={() => setOpen(false)}>
                    Get the app
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
