import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { verifyToken, type JWTPayload } from '@/lib/auth'
import { createClient } from '@supabase/supabase-js'
import { AdminDashboard } from '@/components/admin/admin-dashboard'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

export default async function AdminPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth_token')?.value

  if (!token) {
    redirect('/auth/login')
  }

  const payload = verifyToken(token) as JWTPayload | null

  if (!payload || payload.rol !== 'admin') {
    redirect('/dashboard')
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  // Fetch usuarios
  const { data: usuarios } = await supabase
    .from('usuarios')
    .select('id, nombre, email, rol, created_at')
    .order('created_at', { ascending: false })

  // Fetch escenarios
  const { data: escenarios } = await supabase
    .from('escenarios')
    .select('*')
    .order('id', { ascending: true })

  // Fetch configuracion
  const { data: configuracion } = await supabase
    .from('configuracion')
    .select('*')

  // Fetch simulation stats
  const { count: totalSimulaciones } = await supabase
    .from('simulaciones_backend')
    .select('*', { count: 'exact', head: true })

  return (
    <AdminDashboard
      usuarios={usuarios || []}
      escenarios={escenarios || []}
      configuracion={configuracion || []}
      totalSimulaciones={totalSimulaciones || 0}
      currentUser={payload}
    />
  )
}
