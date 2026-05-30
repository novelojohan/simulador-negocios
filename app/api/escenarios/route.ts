import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: escenarios, error } = await supabase
      .from('escenarios')
      .select('*')
      .eq('activo', true)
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
    console.error('Escenarios error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
