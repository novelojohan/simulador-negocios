// Database types
export interface Profile {
  id: string
  nombre: string | null
  empresa_nombre: string
  puntos: number
  nivel: number
  created_at: string
  updated_at: string
}

export interface EconomicVariables {
  id: string
  tipo_cambio: number
  arancel_sin_tratado: number
  arancel_con_tratado: number
  costo_logistica_maritimo: number
  costo_logistica_aereo: number
  costo_logistica_terrestre: number
  comision_porcentaje: number
  created_at: string
  updated_at: string
}

export interface Simulation {
  id: string
  user_id: string
  pais_destino: string
  precio_usd: number
  cantidad: number
  metodo_logistico: 'maritimo' | 'aereo' | 'terrestre'
  tiene_tratado: boolean
  escenario: string
  tipo_cambio_usado: number
  ingreso_mxn: number
  costo_produccion: number
  costo_logistica: number
  costo_arancel: number
  costo_comision: number
  costo_total: number
  utilidad_neta: number
  variacion_tipo_cambio: number
  puntos_ganados: number
  created_at: string
}

export interface Achievement {
  id: string
  codigo: string
  nombre: string
  descripcion: string
  puntos_requeridos: number
  icono: string
}

export interface UserAchievement {
  id: string
  user_id: string
  achievement_id: string
  unlocked_at: string
  achievement?: Achievement
}

// Simulation types
export interface SimulationInput {
  paisDestino: string
  precioUsd: number
  cantidad: number
  metodoLogistico: 'maritimo' | 'aereo' | 'terrestre'
  tieneTratado: boolean
  escenario: ScenarioType
}

export interface SimulationResult {
  ingresoMxn: number
  costoProduccion: number
  costoLogistica: number
  costoArancel: number
  costoComision: number
  costoTotal: number
  utilidadNeta: number
  tipoCambioUsado: number
  variacionTipoCambio: number
  puntosGanados: number
  esRentable: boolean
  margenUtilidad: number
}

export type ScenarioType = 
  | 'estabilidad_tmec'
  | 'depreciacion_peso'
  | 'sin_tratado'
  | 'crisis_logistica'

export interface Scenario {
  id: ScenarioType
  nombre: string
  descripcion: string
  explicacionEconomica: string
  efectoExportaciones: string
  cambiosCostos: string
  aprendizaje: string
  tipoCambioMultiplier: number
  arancelOverride?: number
  logisticaMultiplier: number
  color: string
  icon: string
}

export interface Country {
  codigo: string
  nombre: string
  bandera: string
  tieneTratado: boolean
  region: string
}

export interface GlossaryTerm {
  termino: string
  definicion: string
  ejemplo?: string
  categoria: 'comercio' | 'finanzas' | 'logistica' | 'legal'
}
