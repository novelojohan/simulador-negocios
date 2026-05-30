import { SimulationInput, SimulationResult, EconomicVariables, ScenarioType } from './types'
import { SCENARIOS, PRODUCTION_COST_PER_UNIT } from './constants'

/**
 * Calcula los resultados de una simulación de exportación
 * 
 * Fórmulas utilizadas:
 * - Ingreso (MXN) = Precio (USD) × Cantidad × Tipo de cambio
 * - Arancel = Ingreso × Tasa arancelaria
 * - Costo total = Producción + Logística + Comisión + Arancel
 * - Utilidad neta = Ingreso − Costos totales
 * - Variación % = ((Nuevo tipo de cambio − Tipo base) / Tipo base) × 100
 */
export function calculateSimulation(
  input: SimulationInput,
  economicVars: EconomicVariables
): SimulationResult {
  const scenario = SCENARIOS[input.escenario]
  
  // Aplicar modificadores del escenario al tipo de cambio
  const tipoCambioBase = Number(economicVars.tipo_cambio)
  const tipoCambioUsado = tipoCambioBase * scenario.tipoCambioMultiplier
  
  // Calcular variación del tipo de cambio
  const variacionTipoCambio = ((tipoCambioUsado - tipoCambioBase) / tipoCambioBase) * 100
  
  // Calcular ingreso en MXN
  // Ingreso (MXN) = Precio (USD) × Cantidad × Tipo de cambio
  const ingresoMxn = input.precioUsd * input.cantidad * tipoCambioUsado
  
  // Calcular costo de producción
  const costoProduccion = PRODUCTION_COST_PER_UNIT * input.cantidad
  
  // Calcular costo logístico según método
  let costoLogisticaBase: number
  switch (input.metodoLogistico) {
    case 'maritimo':
      costoLogisticaBase = Number(economicVars.costo_logistica_maritimo)
      break
    case 'aereo':
      costoLogisticaBase = Number(economicVars.costo_logistica_aereo)
      break
    case 'terrestre':
      costoLogisticaBase = Number(economicVars.costo_logistica_terrestre)
      break
    default:
      costoLogisticaBase = Number(economicVars.costo_logistica_maritimo)
  }
  
  // Aplicar multiplicador de logística del escenario
  const costoLogistica = costoLogisticaBase * scenario.logisticaMultiplier
  
  // Calcular arancel
  // Si el escenario tiene override de arancel, usar ese valor
  // Si no, usar arancel según tratado
  let tasaArancel: number
  if (scenario.arancelOverride !== undefined) {
    tasaArancel = scenario.arancelOverride
  } else {
    tasaArancel = input.tieneTratado 
      ? Number(economicVars.arancel_con_tratado)
      : Number(economicVars.arancel_sin_tratado)
  }
  
  // Arancel = Ingreso × Tasa arancelaria
  const costoArancel = ingresoMxn * tasaArancel
  
  // Calcular comisión
  const costoComision = ingresoMxn * Number(economicVars.comision_porcentaje)
  
  // Calcular costo total
  // Costo total = Producción + Logística + Comisión + Arancel
  const costoTotal = costoProduccion + costoLogistica + costoComision + costoArancel
  
  // Calcular utilidad neta
  // Utilidad neta = Ingreso − Costos totales
  const utilidadNeta = ingresoMxn - costoTotal
  
  // Calcular margen de utilidad
  const margenUtilidad = (utilidadNeta / ingresoMxn) * 100
  
  // Calcular puntos ganados
  const puntosGanados = calculatePoints(utilidadNeta, input.escenario, margenUtilidad)
  
  return {
    ingresoMxn: Math.round(ingresoMxn * 100) / 100,
    costoProduccion: Math.round(costoProduccion * 100) / 100,
    costoLogistica: Math.round(costoLogistica * 100) / 100,
    costoArancel: Math.round(costoArancel * 100) / 100,
    costoComision: Math.round(costoComision * 100) / 100,
    costoTotal: Math.round(costoTotal * 100) / 100,
    utilidadNeta: Math.round(utilidadNeta * 100) / 100,
    tipoCambioUsado: Math.round(tipoCambioUsado * 10000) / 10000,
    variacionTipoCambio: Math.round(variacionTipoCambio * 100) / 100,
    puntosGanados,
    esRentable: utilidadNeta > 0,
    margenUtilidad: Math.round(margenUtilidad * 100) / 100
  }
}

/**
 * Calcula los puntos ganados según el resultado de la simulación
 */
function calculatePoints(
  utilidadNeta: number, 
  escenario: ScenarioType,
  margenUtilidad: number
): number {
  let puntos = 10 // Puntos base por completar simulación
  
  // Puntos por utilidad positiva
  if (utilidadNeta > 0) {
    puntos += 15
    
    // Bonus por margen alto
    if (margenUtilidad > 20) puntos += 10
    if (margenUtilidad > 30) puntos += 15
  }
  
  // Bonus por escenarios difíciles
  if (escenario === 'crisis_logistica' && utilidadNeta > 0) {
    puntos += 20 // Bonus por sobrevivir crisis
  }
  
  if (escenario === 'sin_tratado' && utilidadNeta > 0) {
    puntos += 15 // Bonus por exportar sin tratado
  }
  
  return puntos
}

/**
 * Determina el nivel del usuario basado en sus puntos
 */
export function getUserLevel(puntos: number): { nivel: number; nombre: string; progreso: number; siguienteNivel: number } {
  const levels = [
    { nivel: 1, puntos: 0, nombre: 'Principiante' },
    { nivel: 2, puntos: 200, nombre: 'Aprendiz' },
    { nivel: 3, puntos: 500, nombre: 'Comerciante' },
    { nivel: 4, puntos: 1000, nombre: 'Exportador' },
    { nivel: 5, puntos: 2000, nombre: 'Empresario Global' },
    { nivel: 6, puntos: 5000, nombre: 'Magnate del Comercio' },
  ]
  
  let currentLevel = levels[0]
  let nextLevel = levels[1]
  
  for (let i = levels.length - 1; i >= 0; i--) {
    if (puntos >= levels[i].puntos) {
      currentLevel = levels[i]
      nextLevel = levels[i + 1] || levels[i]
      break
    }
  }
  
  const puntosEnNivel = puntos - currentLevel.puntos
  const puntosParaSiguiente = nextLevel.puntos - currentLevel.puntos
  const progreso = puntosParaSiguiente > 0 
    ? (puntosEnNivel / puntosParaSiguiente) * 100 
    : 100
  
  return {
    nivel: currentLevel.nivel,
    nombre: currentLevel.nombre,
    progreso: Math.min(100, Math.round(progreso)),
    siguienteNivel: nextLevel.puntos
  }
}

/**
 * Formatea un número como moneda MXN
 */
export function formatCurrency(amount: number, currency: 'MXN' | 'USD' = 'MXN'): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

/**
 * Formatea un número como porcentaje
 */
export function formatPercentage(value: number): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}
