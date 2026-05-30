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

// GET all escenarios (admin only - includes inactive)
export async function GET() {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }

  try {
    const supabase = await createClient()

    const { data: escenarios, error } = await supabase
      .from('escenarios')
      .select('*')
      .order('id')

    if (error) {
      console.error('Error fetching escenarios:', error)
      return NextResponse.json(
        { error: 'Error al obtener escenarios' },
        { status: 500 }
      )
    }

    return NextResponse.json({ escenarios })

  } catch (error) {
    console.error('Admin escenarios error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// PATCH update escenario (admin only)
export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin()
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status })
  }

  try {
    const body = await request.json()
    const { id, tipo_cambio, tasa_arancelaria, costo_logistico, activo } = body

    if (!id) {
      return NextResponse.json(
        { error: 'ID del escenario es requerido' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const updateData: Record<string, unknown> = { updated_at: new Date().toISOString() }
    if (tipo_cambio !== undefined) updateData.tipo_cambio = tipo_cambio
    if (tasa_arancelaria !== undefined) updateData.tasa_arancelaria = tasa_arancelaria
    if (costo_logistico !== undefined) updateData.costo_logistico = costo_logistico
    if (activo !== undefined) updateData.activo = activo

    const { data: escenario, error } = await supabase
      .from('escenarios')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating escenario:', error)
      return NextResponse.json(
        { error: 'Error al actualizar el escenario' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Escenario actualizado exitosamente',
      escenario
    })

  } catch (error) {
    console.error('Admin escenarios PATCH error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
