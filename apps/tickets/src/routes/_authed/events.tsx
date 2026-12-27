import {
  Link,
  Outlet,
  createFileRoute,
  useMatchRoute,
  useRouter,
} from '@tanstack/react-router'
import { Input, Button } from '@passry/ui'
import { Plus } from 'lucide-react'
import { useSession } from '@/hooks/session'
import { toast } from 'sonner'

export const Route = createFileRoute('/_authed/events')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: session } = useSession()
  const matchRoute = useMatchRoute()
  const router = useRouter()

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <div
          defaultValue="events"
          className="w-full flex-col justify-start gap-6"
        >
          <div className="flex items-center justify-between px-4 lg:px-6 mb-6 lg:mb-4">
            <div className="flex items-center gap-2">
              {matchRoute({ to: '/events' }) && <Input placeholder="Search" />}
            </div>

            {!matchRoute({ to: '/events/new' }) && (
              <Button
                className=""
                onClick={() => {
                  if (!session?.org) {
                    toast.info('Create an organization to start creating events')
                  } else {
                    router.navigate({ to: '/events/new' })
                  }
                }}
              >
                <span className="hidden md:inline">Create event</span>{' '}
                <Plus className="md:ml-2 size-4" />
              </Button>
            )}
          </div>
          <div className="flex flex-col gap-4 overflow-auto">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
