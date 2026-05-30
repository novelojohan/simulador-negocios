import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { verifyToken, type JWTPayload } from '@/lib/auth'

export default async function AdminLayout({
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

  // Only admins can access admin pages
  if (payload.rol !== 'admin') {
    redirect('/dashboard')
  }

  return <>{children}</>
}
