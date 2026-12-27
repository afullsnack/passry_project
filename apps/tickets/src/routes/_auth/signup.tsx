import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { Button, Input, Label } from '@passry/ui'
import { toast } from 'sonner'
import { client } from '@/lib/api-client'

export const Route = createFileRoute('/_auth/signup')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()

  const handleSignup = async (e: Event) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)

    try {
      await client.auth.signup({
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        password: formData.get('password') as string,
      })
      toast.success('Account created successfully')
      navigate({ to: '/_auth/login' })
    } catch (error: any) {
      toast.error(error.message || 'Signup failed')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-md w-full space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Create account</h1>
          <p className="text-muted-foreground">Join Passry Tickets today</p>
        </div>
        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input name="name" required className="w-full" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" name="email" required className="w-full" />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input type="password" name="password" required className="w-full" />
          </div>
          <Button type="submit" className="w-full">Create account</Button>
        </form>
        <p className="text-center text-sm">
          Already have an account?{' '}
          <Link to="/_auth/login" className="text-primary underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
