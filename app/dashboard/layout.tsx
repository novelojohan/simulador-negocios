import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { verifyToken, type JWTPayload } from '@/lib/auth'
import { DashboardNav } from '@/components/dashboard/dashboard-nav'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth_token')?.value

  if (!token) {
    redirect('/auth/login')
  }

  const payload = verifyToken(token) as JWTPayload | null

  if (!payload) {
    redirect('/auth/login')
  }

  // Create a user object compatible with the dashboard nav
  const user = {
    id: payload.userId,
    email: payload.email,
    nombre: payload.nombre,
    rol: payload.rol
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav user={user} />
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  )
}
