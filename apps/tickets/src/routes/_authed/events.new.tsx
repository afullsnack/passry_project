import { createFileRoute, useRouter } from '@tanstack/react-router'
import { Button, Input, Textarea } from '@passry/ui'
import { useSession } from '@/hooks/session'
import { toast } from 'sonner'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/_authed/events/new')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: session } = useSession()
  const router = useRouter()

  const handleCreate = async (e: Event) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)

    if (!session) {
      toast.error('User must be logged in to create an event')
      return
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: formData.get('title'),
          price: parseFloat(formData.get('price') as string) || 0,
          quantity: parseInt(formData.get('quantity') as string) || 1,
          eventId: formData.get('eventId') as string,
          orgId: session.user?.id || '',
          isFree: formData.get('isFree') === 'true',
        }),
      })

      if (response.ok) {
        toast.success('Event created successfully')
        router.navigate({ to: '/events' })
      } else {
        toast.error('Failed to create event')
      }
    } catch (error) {
      toast.error('Failed to create event')
    }
  }

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <div className="w-full flex-col justify-start gap-6 px-4 lg:px-6">
          <h1 className="text-2xl lg:text-3xl font-extrabold">Create Event</h1>
          <form onSubmit={handleCreate} className="space-y-4 max-w-2xl">
            <div>
              <label className="block text-sm font-medium">Event Title</label>
              <Input name="title" placeholder="Enter event title" className="mt-1 block w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium">Price</label>
              <Input type="number" name="price" placeholder="0.00" className="mt-1 block w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium">Quantity</label>
              <Input type="number" name="quantity" placeholder="1" className="mt-1 block w-full" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" name="isFree" id="isFree" />
              <label htmlFor="isFree" className="text-sm">Free event</label>
            </div>
            <Button type="submit">Create Event</Button>
          </form>
        </div>
      </div>
    </div>
  )
}
