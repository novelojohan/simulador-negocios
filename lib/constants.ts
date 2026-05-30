import { Country, Scenario, GlossaryTerm } from './types'

export const COUNTRIES: Country[] = [
  { codigo: 'US', nombre: 'Estados Unidos', bandera: '🇺🇸', tieneTratado: true, region: 'América del Norte' },
  { codigo: 'CA', nombre: 'Canadá', bandera: '🇨🇦', tieneTratado: true, region: 'América del Norte' },
  { codigo: 'JP', nombre: 'Japón', bandera: '🇯🇵', tieneTratado: true, region: 'Asia' },
  { codigo: 'DE', nombre: 'Alemania', bandera: '🇩🇪', tieneTratado: true, region: 'Europa' },
  { codigo: 'ES', nombre: 'España', bandera: '🇪🇸', tieneTratado: true, region: 'Europa' },
  { codigo: 'CN', nombre: 'China', bandera: '🇨🇳', tieneTratado: false, region: 'Asia' },
  { codigo: 'BR', nombre: 'Brasil', bandera: '🇧🇷', tieneTratado: false, region: 'América del Sur' },
  { codigo: 'IN', nombre: 'India', bandera: '🇮🇳', tieneTratado: false, region: 'Asia' },
  { codigo: 'GB', nombre: 'Reino Unido', bandera: '🇬🇧', tieneTratado: true, region: 'Europa' },
  { codigo: 'FR', nombre: 'Francia', bandera: '🇫🇷', tieneTratado: true, region: 'Europa' },
]

export const SCENARIOS: Record<string, Scenario> = {
  estabilidad_tmec: {
    id: 'estabilidad_tmec',
    nombre: 'Estabilidad Económica con T-MEC',
    descripcion: 'Condiciones óptimas de comercio con Estados Unidos y Canadá bajo el tratado T-MEC.',
    explicacionEconomica: 'El T-MEC (Tratado entre México, Estados Unidos y Canadá) elimina aranceles para productos que cumplen con las reglas de origen. El tipo de cambio se mantiene estable, permitiendo una planificación financiera predecible.',
    efectoExportaciones: 'Las exportaciones son más competitivas al no tener que pagar aranceles. Los costos son predecibles y los márgenes de ganancia son más estables.',
    cambiosCostos: 'Sin aranceles (0%), tipo de cambio estable, costos logísticos normales.',
    aprendizaje: 'Los tratados de libre comercio facilitan el comercio internacional al reducir barreras arancelarias y no arancelarias.',
    tipoCambioMultiplier: 1.0,
    arancelOverride: 0,
    logisticaMultiplier: 1.0,
    color: 'bg-emerald-500',
    icon: 'Shield'
  },
  depreciacion_peso: {
    id: 'depreciacion_peso',
    nombre: 'Depreciación del Peso Mexicano',
    descripcion: 'El peso mexicano se deprecia significativamente frente al dólar estadounidense.',
    explicacionEconomica: 'Cuando el peso se deprecia, cada dólar que recibe el exportador vale más pesos mexicanos. Esto incrementa los ingresos en moneda local, pero también puede afectar los costos de insumos importados.',
    efectoExportaciones: 'Mayor ingreso en pesos por cada dólar exportado. Las exportaciones mexicanas se vuelven más competitivas en precio a nivel internacional.',
    cambiosCostos: 'El tipo de cambio aumenta aproximadamente 15%, incrementando los ingresos en MXN pero también algunos costos.',
    aprendizaje: 'El riesgo cambiario puede beneficiar o perjudicar a los exportadores. Una depreciación favorece las exportaciones pero encarece las importaciones.',
    tipoCambioMultiplier: 1.15,
    logisticaMultiplier: 1.05,
    color: 'bg-amber-500',
    icon: 'TrendingUp'
  },
  sin_tratado: {
    id: 'sin_tratado',
    nombre: 'Mercado Sin Tratado Comercial',
    descripcion: 'Exportación a un país sin acuerdo comercial preferencial con México.',
    explicacionEconomica: 'Sin un tratado comercial, las exportaciones están sujetas a aranceles según las reglas de la OMC (Organización Mundial del Comercio). Estos aranceles aumentan el costo final del producto.',
    efectoExportaciones: 'Los productos mexicanos son menos competitivos en precio debido al arancel. El importador puede optar por proveedores de países con tratados preferenciales.',
    cambiosCostos: 'Arancel del 20% sobre el valor de la mercancía, incrementando significativamente los costos.',
    aprendizaje: 'Los tratados comerciales son herramientas estratégicas que dan ventajas competitivas a los exportadores.',
    tipoCambioMultiplier: 1.0,
    arancelOverride: 0.20,
    logisticaMultiplier: 1.0,
    color: 'bg-rose-500',
    icon: 'AlertTriangle'
  },
  crisis_logistica: {
    id: 'crisis_logistica',
    nombre: 'Crisis Logística Internacional',
    descripcion: 'Disrupción en las cadenas de suministro globales que incrementa los costos de transporte.',
    explicacionEconomica: 'Las crisis logísticas (como la pandemia de COVID-19 o bloqueos de canales importantes) causan escasez de contenedores, congestión portuaria y aumentos dramáticos en los fletes.',
    efectoExportaciones: 'Los costos de transporte se disparan, reduciendo los márgenes de ganancia o haciendo que algunos productos no sean rentables para exportar.',
    cambiosCostos: 'Costos logísticos aumentan hasta 80%. Los tiempos de entrega se extienden significativamente.',
    aprendizaje: 'La diversificación de rutas logísticas y la planificación de contingencias son esenciales en el comercio internacional.',
    tipoCambioMultiplier: 1.0,
    logisticaMultiplier: 1.8,
    color: 'bg-purple-500',
    icon: 'Ship'
  }
}

export const GLOSSARY: GlossaryTerm[] = [
  {
    termino: 'Exportación',
    definicion: 'Venta de bienes o servicios producidos en un país a compradores ubicados en otro país.',
    ejemplo: 'Una empresa mexicana que vende aguacates a Estados Unidos está realizando una exportación.',
    categoria: 'comercio'
  },
  {
    termino: 'Tipo de Cambio',
    definicion: 'Precio de una moneda expresado en términos de otra moneda. Indica cuántas unidades de moneda local se necesitan para comprar una unidad de moneda extranjera.',
    ejemplo: 'Si el tipo de cambio es 17.50 MXN/USD, significa que necesitas 17.50 pesos mexicanos para comprar 1 dólar estadounidense.',
    categoria: 'finanzas'
  },
  {
    termino: 'Arancel',
    definicion: 'Impuesto que se cobra a las mercancías cuando cruzan las fronteras de un país. Puede ser ad valorem (porcentaje del valor) o específico (cantidad fija por unidad).',
    ejemplo: 'Un arancel del 20% sobre una importación de $1,000 USD significa un impuesto de $200 USD.',
    categoria: 'comercio'
  },
  {
    termino: 'T-MEC',
    definicion: 'Tratado entre México, Estados Unidos y Canadá. Sustituyó al TLCAN en 2020. Establece reglas para el comercio y la inversión entre los tres países.',
    ejemplo: 'Gracias al T-MEC, muchos productos mexicanos entran a EE.UU. y Canadá sin pagar aranceles.',
    categoria: 'legal'
  },
  {
    termino: 'OMC',
    definicion: 'Organización Mundial del Comercio. Organismo internacional que regula las normas del comercio entre países y resuelve disputas comerciales.',
    ejemplo: 'México puede presentar una queja ante la OMC si considera que otro país aplica aranceles injustos.',
    categoria: 'legal'
  },
  {
    termino: 'Dumping',
    definicion: 'Práctica comercial de vender productos en el extranjero a precios inferiores a su costo de producción o al precio en el mercado local.',
    ejemplo: 'Si China vende acero en México más barato de lo que lo vende en su propio país, podría considerarse dumping.',
    categoria: 'comercio'
  },
  {
    termino: 'Barreras Comerciales',
    definicion: 'Restricciones impuestas por gobiernos para limitar el comercio internacional. Pueden ser arancelarias (impuestos) o no arancelarias (cuotas, regulaciones técnicas).',
    ejemplo: 'Requisitos de etiquetado especial, certificaciones sanitarias o límites de cantidad importada son barreras no arancelarias.',
    categoria: 'comercio'
  },
  {
    termino: 'Cadena de Suministro',
    definicion: 'Red de organizaciones, personas, actividades, información y recursos involucrados en mover un producto desde el proveedor hasta el cliente final.',
    ejemplo: 'La cadena de suministro del tequila incluye agricultores de agave, destiladores, embotelladores, transportistas y distribuidores.',
    categoria: 'logistica'
  },
  {
    termino: 'Incoterms',
    definicion: 'Términos comerciales internacionales publicados por la Cámara de Comercio Internacional que definen las responsabilidades de compradores y vendedores.',
    ejemplo: 'FOB (Free On Board) significa que el vendedor entrega la mercancía a bordo del buque y desde ahí el comprador asume costos y riesgos.',
    categoria: 'logistica'
  },
  {
    termino: 'Riesgo Cambiario',
    definicion: 'Posibilidad de pérdidas financieras debido a fluctuaciones en los tipos de cambio entre monedas.',
    ejemplo: 'Si acordaste vender en USD pero el peso se aprecia, recibirás menos pesos de lo esperado.',
    categoria: 'finanzas'
  },
  {
    termino: 'Balanza Comercial',
    definicion: 'Diferencia entre el valor de las exportaciones e importaciones de un país en un período determinado.',
    ejemplo: 'Si México exporta más de lo que importa, tiene una balanza comercial positiva o superávit.',
    categoria: 'comercio'
  },
  {
    termino: 'Flete',
    definicion: 'Costo del transporte de mercancías de un lugar a otro, especialmente por vía marítima o aérea.',
    ejemplo: 'El flete marítimo de un contenedor de Veracruz a Rotterdam puede costar entre $2,000 y $5,000 USD.',
    categoria: 'logistica'
  },
  {
    termino: 'Zona Franca',
    definicion: 'Área geográfica donde las mercancías pueden ser almacenadas, manufacturadas o procesadas sin pagar aranceles hasta que salgan de la zona.',
    ejemplo: 'Las maquiladoras en la frontera norte de México operan bajo regímenes similares a zonas francas.',
    categoria: 'comercio'
  },
  {
    termino: 'Valor Agregado',
    definicion: 'Incremento en el valor de un producto durante su proceso de producción o transformación.',
    ejemplo: 'Exportar muebles de madera tiene más valor agregado que exportar madera en bruto.',
    categoria: 'comercio'
  },
  {
    termino: 'Competitividad',
    definicion: 'Capacidad de una empresa o país para producir bienes o servicios que satisfagan los mercados internacionales manteniendo rentabilidad.',
    ejemplo: 'México es competitivo en la industria automotriz por su mano de obra calificada y ubicación geográfica.',
    categoria: 'comercio'
  }
]

export const PRODUCTION_COST_PER_UNIT = 150 // MXN por unidad base

export const LEVEL_THRESHOLDS = [
  { nivel: 1, puntos: 0, nombre: 'Principiante' },
  { nivel: 2, puntos: 200, nombre: 'Aprendiz' },
  { nivel: 3, puntos: 500, nombre: 'Comerciante' },
  { nivel: 4, puntos: 1000, nombre: 'Exportador' },
  { nivel: 5, puntos: 2000, nombre: 'Empresario Global' },
  { nivel: 6, puntos: 5000, nombre: 'Magnate del Comercio' },
]

export const LOGISTICS_METHODS = {
  maritimo: {
    nombre: 'Marítimo',
    descripcion: 'Transporte por barco. Más económico pero más lento.',
    tiempoDias: '15-30 días',
    icon: 'Ship'
  },
  aereo: {
    nombre: 'Aéreo',
    descripcion: 'Transporte por avión. Más rápido pero más costoso.',
    tiempoDias: '2-5 días',
    icon: 'Plane'
  },
  terrestre: {
    nombre: 'Terrestre',
    descripcion: 'Transporte por camión. Ideal para países cercanos.',
    tiempoDias: '3-7 días',
    icon: 'Truck'
  }
}
