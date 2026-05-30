import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getSession } from '@/lib/auth'

// Middleware to check admin role
async function requireAdmin() {
  const session = await getSession()
  if (!session) {
    return { error: 'No autorizado', status: 401 }
  }
  if (session.rol !== 'admin') {
    return { error: 'Acceso denegado. Se requieren permisos de administrador.', status: 403 }
  }
  return { session }
}

// GET all configuration
export async function GET() {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }

  try {
    const supabase = await createClient()

    const { data: configuracion, error } = await supabase
      .from('configuracion')
      .select('*')
      .order('clave')

    if (error) {
      console.error('Error fetching configuracion:', error)
      return NextResponse.json(
        { error: 'Error al obtener configuración' },
        { status: 500 }
      )
    }

    // Convert to object for easier access
    const config: Record<string, string> = {}
    configuracion?.forEach(item => {
      config[item.clave] = item.valor
    })

    return NextResponse.json({ configuracion: config })

  } catch (error) {
    console.error('Admin configuracion error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PATCH update configuration
export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }

  try {
    const body = await request.json()
    const { clave, valor } = body

    if (!clave || valor === undefined) {
      return NextResponse.json(
        { error: 'clave y valor son requeridos' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from('configuracion')
      .upsert({
        clave,
        valor: String(valor),
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) {
      console.error('Error updating configuracion:', error)
      return NextResponse.json(
        { error: 'Error al actualizar configuración' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Configuración actualizada exitosamente',
      configuracion: data
    })

  } catch (error) {
    console.error('Admin configuracion PATCH error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
