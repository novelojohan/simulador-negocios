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

// GET all users (admin only)
export async function GET() {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }

  try {
    const supabase = await createClient()

    const { data: usuarios, error } = await supabase
      .from('usuarios')
      .select('id, nombre, email, rol, created_at')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching usuarios:', error)
      return NextResponse.json(
        { error: 'Error al obtener usuarios' },
        { status: 500 }
      )
    }

    return NextResponse.json({ usuarios })

  } catch (error) {
    console.error('Admin usuarios error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PATCH update user role (admin only)
export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }

  try {
    const body = await request.json()
    const { userId, rol } = body

    if (!userId || !rol) {
      return NextResponse.json(
        { error: 'userId y rol son requeridos' },
        { status: 400 }
      )
    }

    if (!['estudiante', 'admin'].includes(rol)) {
      return NextResponse.json(
        { error: 'Rol inválido. Debe ser "estudiante" o "admin"' },
        { status: 400 }
      )
    }

    // Prevent admin from demoting themselves
    if (userId === auth.session.userId && rol !== 'admin') {
      return NextResponse.json(
        { error: 'No puedes remover tus propios permisos de administrador' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data: updatedUser, error } = await supabase
      .from('usuarios')
      .update({ rol })
      .eq('id', userId)
      .select('id, nombre, email, rol')
      .single()

    if (error) {
      console.error('Error updating user role:', error)
      return NextResponse.json(
        { error: 'Error al actualizar el rol del usuario' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Rol actualizado exitosamente',
      usuario: updatedUser
    })

  } catch (error) {
    console.error('Admin PATCH error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
