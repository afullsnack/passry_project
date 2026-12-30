'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { subscribe } from '@/actions/subscribe'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  const { isPending, mutateAsync } = useMutation({
    mutationKey: ['subscribe'],
    mutationFn: async (params: {
      email: string
      subscribed: boolean
      data?: Record<string, string>
    }) => subscribe({ data: params }),
  })

  return (
    <section className="py-[72px]">
      <div className="wrap">
        <div className="grid gap-8 rounded-[24px] bg-[#03696b] px-6 py-10 text-[#eef8f8] md:grid-cols-[1fr_1fr] md:px-12 md:py-14">
          <div className="flex flex-col gap-3">
            <p className="text-[11px] tracking-[0.12em] text-[#b7d4d6] uppercase">
              Waitlist
            </p>
            <h2 className="font-display text-[clamp(28px,4vw,48px)] leading-[1.06] tracking-[-0.018em]">
              Hear when a new market or city opens.
            </h2>
            <p className="max-w-md text-[16px] leading-[1.5] text-[#b7d4d6]">
              Leave a name and email. We use it to send launch notes, not a daily
              digest.
            </p>
          </div>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (!name) {
                toast.error('Name is required')
                return
              }
              if (!email) {
                toast.error('Email is required')
                return
              }
              toast.promise(
                mutateAsync({
                  email,
                  subscribed: true,
                  data: { name },
                }).then(() => {
                  setEmail('')
                  setName('')
                }),
                {
                  loading: 'Adding to waitlist...',
                  success: 'You have been added to the waitlist',
                  error: 'Something went wrong',
                },
              )
            }}
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="waitlist-name" className="text-[#eef8f8]">
                Name
              </Label>
              <Input
                id="waitlist-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-11 rounded-full border-white/15 bg-[#024647] text-[#eef8f8]"
                autoComplete="name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="waitlist-email" className="text-[#eef8f8]">
                Email
              </Label>
              <Input
                id="waitlist-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-11 rounded-full border-white/15 bg-[#024647] text-[#eef8f8]"
                autoComplete="email"
              />
            </div>
            <Button
              type="submit"
              disabled={isPending}
              className="h-[52px] rounded-full bg-lemon text-accent-foreground hover:bg-lemon/90"
            >
              Join the waitlist
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
