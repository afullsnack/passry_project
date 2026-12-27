import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { Button, Input, Label } from '@passry/ui'
import { toast } from 'sonner'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/_auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()

  const handleLogin = async (e: Event) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)

    try {
      await client.auth.login({
        email: formData.get('email') as string,
        password: formData.get('password') as string,
      })
      toast.success('Logged in successfully')
      navigate({ to: '/events' })
    } catch (error: any) {
      toast.error(error.message || 'Login failed')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-md w-full space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" name="email" required className="w-full" />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input type="password" name="password" required className="w-full" />
          </div>
          <Button type="submit" className="w-full">Sign in</Button>
        </form>
        <p className="text-center text-sm">
          Don't have an account?{' '}
          <Link to="/_auth/signup" className="text-primary underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
