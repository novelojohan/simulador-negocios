import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getSession } from '@/lib/auth'

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const supabase = await createClient()

    const { data: simulaciones, error } = await supabase
      .from('simulaciones_backend')
      .select('*')
      .eq('usuario_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching simulaciones:', error)
      return NextResponse.json(
        { error: 'Error al obtener simulaciones' },
        { status: 500 }
      )
    }

    return NextResponse.json({ simulaciones })

  } catch (error) {
    console.error('Simulaciones error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { escenario_id, precio_usd, volumen, costo_produccion, comisiones = 0 } = body

    // Validate input
    if (!escenario_id || !precio_usd || !volumen || costo_produccion === undefined) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Get escenario data
    const { data: escenario, error: escenarioError } = await supabase
      .from('escenarios')
      .select('*')
      .eq('id', escenario_id)
      .single()

    if (escenarioError || !escenario) {
      return NextResponse.json(
        { error: 'Escenario no encontrado' },
        { status: 404 }
      )
    }

    // Get tipo_cambio_base from configuracion
    const { data: configData } = await supabase
      .from('configuracion')
      .select('valor')
      .eq('clave', 'tipo_cambio_base')
      .single()

    const tipoCambioBase = configData ? parseFloat(configData.valor) : 18.50

    // Calculate simulation results
    const tipoCambio = parseFloat(escenario.tipo_cambio)
    const tasaArancelaria = parseFloat(escenario.tasa_arancelaria)
    const costoLogistico = parseFloat(escenario.costo_logistico)

    const ingresoMxn = precio_usd * volumen * tipoCambio
    const arancelMxn = ingresoMxn * tasaArancelaria
    const costoTotalMxn = costo_produccion + costoLogistico + comisiones + arancelMxn
    const utilidadMxn = ingresoMxn - costoTotalMxn
    const variacionTcPct = ((tipoCambio - tipoCambioBase) / tipoCambioBase) * 100

    // Insert simulation
    const { data: simulacion, error: insertError } = await supabase
      .from('simulaciones_backend')
      .insert({
        usuario_id: session.userId,
        escenario_id,
        snap_nombre_escenario: escenario.nombre,
        snap_tipo_cambio: tipoCambio,
        snap_tasa_arancelaria: tasaArancelaria,
        snap_costo_logistico: costoLogistico,
        snap_tc_base: tipoCambioBase,
        precio_usd,
        volumen,
        costo_produccion,
        comisiones,
        ingreso_mxn: ingresoMxn,
        arancel_mxn: arancelMxn,
        costo_total_mxn: costoTotalMxn,
        utilidad_mxn: utilidadMxn,
        variacion_tc_pct: variacionTcPct
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error inserting simulacion:', insertError)
      return NextResponse.json(
        { error: 'Error al guardar la simulación' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Simulación guardada exitosamente',
      simulacion
    }, { status: 201 })

  } catch (error) {
    console.error('Simulacion POST error:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
