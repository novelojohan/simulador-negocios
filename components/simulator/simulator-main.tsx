'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { 
  Ship, 
  Plane, 
  Truck, 
  Info, 
  Calculator, 
  AlertTriangle, 
  TrendingUp,
  Shield,
  Zap,
  HelpCircle,
  Loader2
} from 'lucide-react'
import { EconomicVariables, SimulationInput, SimulationResult, ScenarioType } from '@/lib/types'
import { COUNTRIES, SCENARIOS, LOGISTICS_METHODS } from '@/lib/constants'
import { calculateSimulation, formatCurrency, formatPercentage } from '@/lib/simulation-engine'
import { SimulationResults } from './simulation-results'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface SimulatorMainProps {
  economicVars: EconomicVariables | null
  userId: string
  currentPoints: number
}

export function SimulatorMain({ economicVars, userId, currentPoints }: SimulatorMainProps) {
  const router = useRouter()
  const supabase = createClient()
  
  const [step, setStep] = useState<'config' | 'results'>('config')
  const [loading, setLoading] = useState(false)
  
  // Form state
  const [paisDestino, setPaisDestino] = useState('')
  const [precioUsd, setPrecioUsd] = useState('')
  const [cantidad, setCantidad] = useState('')
  const [metodoLogistico, setMetodoLogistico] = useState<'maritimo' | 'aereo' | 'terrestre'>('maritimo')
  const [escenario, setEscenario] = useState<ScenarioType>('estabilidad_tmec')
  
  // Results state
  const [results, setResults] = useState<SimulationResult | null>(null)
  const [simulationInput, setSimulationInput] = useState<SimulationInput | null>(null)

  const selectedCountry = COUNTRIES.find(c => c.codigo === paisDestino)
  const selectedScenario = SCENARIOS[escenario]

  const handleCalculate = () => {
    if (!economicVars) {
      toast.error('Error al cargar variables económicas')
      return
    }

    if (!paisDestino || !precioUsd || !cantidad) {
      toast.error('Por favor completa todos los campos')
      return
    }

    const input: SimulationInput = {
      paisDestino: selectedCountry?.nombre || paisDestino,
      precioUsd: parseFloat(precioUsd),
      cantidad: parseInt(cantidad),
      metodoLogistico,
      tieneTratado: selectedCountry?.tieneTratado || false,
      escenario
    }

    const calculatedResults = calculateSimulation(input, economicVars)
    setResults(calculatedResults)
    setSimulationInput(input)
    setStep('results')
  }

  const handleSaveSimulation = async () => {
    if (!results || !simulationInput || !economicVars) return

    setLoading(true)

    try {
      // Save simulation
      const { error: simError } = await supabase.from('simulations').insert({
        user_id: userId,
        pais_destino: simulationInput.paisDestino,
        precio_usd: simulationInput.precioUsd,
        cantidad: simulationInput.cantidad,
        metodo_logistico: simulationInput.metodoLogistico,
        tiene_tratado: simulationInput.tieneTratado,
        escenario: simulationInput.escenario,
        tipo_cambio_usado: results.tipoCambioUsado,
        ingreso_mxn: results.ingresoMxn,
        costo_produccion: results.costoProduccion,
        costo_logistica: results.costoLogistica,
        costo_arancel: results.costoArancel,
        costo_comision: results.costoComision,
        costo_total: results.costoTotal,
        utilidad_neta: results.utilidadNeta,
        variacion_tipo_cambio: results.variacionTipoCambio,
        puntos_ganados: results.puntosGanados
      })

      if (simError) throw simError

      // Update user points
      const newPoints = currentPoints + results.puntosGanados
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ puntos: newPoints })
        .eq('id', userId)

      if (profileError) throw profileError

      toast.success('¡Simulación guardada!', {
        description: `Ganaste ${results.puntosGanados} puntos`
      })

      router.push('/dashboard')
      router.refresh()
    } catch (error) {
      console.error('Error saving simulation:', error)
      toast.error('Error al guardar la simulación')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setStep('config')
    setResults(null)
    setSimulationInput(null)
  }

  if (step === 'results' && results && simulationInput) {
    return (
      <SimulationResults
        results={results}
        input={simulationInput}
        scenario={selectedScenario}
        onSave={handleSaveSimulation}
        onReset={handleReset}
        loading={loading}
      />
    )
  }

  return (
    <TooltipProvider>
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Simulador de Exportación</h1>
          <p className="text-muted-foreground">
            Configura tu operación de exportación y analiza los resultados financieros
          </p>
        </div>

        {/* Economic Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <IndicatorCard
            label="Tipo de Cambio"
            value={`$${economicVars?.tipo_cambio || '17.50'} MXN/USD`}
            tooltip="Precio actual del dólar estadounidense en pesos mexicanos"
          />
          <IndicatorCard
            label="Arancel Sin Tratado"
            value={`${((economicVars?.arancel_sin_tratado || 0.20) * 100).toFixed(0)}%`}
            tooltip="Impuesto aplicado a exportaciones sin tratado comercial"
          />
          <IndicatorCard
            label="Comisión"
            value={`${((economicVars?.comision_porcentaje || 0.03) * 100).toFixed(0)}%`}
            tooltip="Comisión por servicios de intermediación y trámites"
          />
          <IndicatorCard
            label="Flete Marítimo"
            value={formatCurrency(economicVars?.costo_logistica_maritimo || 3500)}
            tooltip="Costo base de transporte marítimo"
          />
        </div>

        {/* Main Form */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Scenario Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Escenario Económico
                </CardTitle>
                <CardDescription>
                  Selecciona las condiciones del mercado para tu simulación
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={escenario}
                  onValueChange={(value) => setEscenario(value as ScenarioType)}
                  className="grid md:grid-cols-2 gap-4"
                >
                  {Object.values(SCENARIOS).map((scenario) => (
                    <div key={scenario.id}>
                      <RadioGroupItem
                        value={scenario.id}
                        id={scenario.id}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={scenario.id}
                        className="flex flex-col p-4 border rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-muted/50"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`p-2 rounded-lg ${scenario.color} text-white`}>
                            {scenario.icon === 'Shield' && <Shield className="h-4 w-4" />}
                            {scenario.icon === 'TrendingUp' && <TrendingUp className="h-4 w-4" />}
                            {scenario.icon === 'AlertTriangle' && <AlertTriangle className="h-4 w-4" />}
                            {scenario.icon === 'Ship' && <Ship className="h-4 w-4" />}
                          </div>
                          <span className="font-medium">{scenario.nombre}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{scenario.descripcion}</p>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Export Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-primary" />
                  Detalles de Exportación
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Country Selection */}
                <div className="space-y-2">
                  <Label htmlFor="pais" className="flex items-center gap-2">
                    País Destino
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-4 w-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Países con tratado comercial tienen aranceles reducidos o eliminados.</p>
                      </TooltipContent>
                    </Tooltip>
                  </Label>
                  <Select value={paisDestino} onValueChange={setPaisDestino}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un país" />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRIES.map((country) => (
                        <SelectItem key={country.codigo} value={country.codigo}>
                          <div className="flex items-center gap-2">
                            <span>{country.bandera}</span>
                            <span>{country.nombre}</span>
                            {country.tieneTratado && (
                              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                                Tratado
                              </span>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedCountry && (
                    <p className="text-sm text-muted-foreground">
                      {selectedCountry.tieneTratado 
                        ? '✅ Este país tiene tratado comercial con México (arancel reducido)'
                        : '⚠️ Sin tratado comercial - se aplicará arancel completo'}
                    </p>
                  )}
                </div>

                {/* Price and Quantity */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="precio" className="flex items-center gap-2">
                      Precio por Unidad (USD)
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Precio de venta por cada unidad en dólares estadounidenses</p>
                        </TooltipContent>
                      </Tooltip>
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input
                        id="precio"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="25.00"
                        value={precioUsd}
                        onChange={(e) => setPrecioUsd(e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cantidad" className="flex items-center gap-2">
                      Cantidad a Exportar
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Número de unidades que deseas exportar</p>
                        </TooltipContent>
                      </Tooltip>
                    </Label>
                    <Input
                      id="cantidad"
                      type="number"
                      min="1"
                      placeholder="1000"
                      value={cantidad}
                      onChange={(e) => setCantidad(e.target.value)}
                    />
                  </div>
                </div>

                {/* Logistics Method */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    Método Logístico
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-4 w-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>El método de transporte afecta el costo y tiempo de entrega</p>
                      </TooltipContent>
                    </Tooltip>
                  </Label>
                  <RadioGroup
                    value={metodoLogistico}
                    onValueChange={(value) => setMetodoLogistico(value as 'maritimo' | 'aereo' | 'terrestre')}
                    className="grid grid-cols-3 gap-4"
                  >
                    {Object.entries(LOGISTICS_METHODS).map(([key, method]) => (
                      <div key={key}>
                        <RadioGroupItem
                          value={key}
                          id={key}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={key}
                          className="flex flex-col items-center p-4 border rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-muted/50"
                        >
                          {key === 'maritimo' && <Ship className="h-6 w-6 mb-2 text-blue-500" />}
                          {key === 'aereo' && <Plane className="h-6 w-6 mb-2 text-purple-500" />}
                          {key === 'terrestre' && <Truck className="h-6 w-6 mb-2 text-amber-500" />}
                          <span className="font-medium text-sm">{method.nombre}</span>
                          <span className="text-xs text-muted-foreground">{method.tiempoDias}</span>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={handleCalculate} 
                  className="w-full" 
                  size="lg"
                  disabled={!paisDestino || !precioUsd || !cantidad}
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  Calcular Resultados
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* Scenario Info Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  Información del Escenario
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-1">¿Qué ocurre?</h4>
                  <p className="text-sm text-muted-foreground">{selectedScenario.explicacionEconomica}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Efecto en exportaciones</h4>
                  <p className="text-sm text-muted-foreground">{selectedScenario.efectoExportaciones}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Cambios en costos</h4>
                  <p className="text-sm text-muted-foreground">{selectedScenario.cambiosCostos}</p>
                </div>
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-1 text-primary">💡 Aprendizaje</h4>
                  <p className="text-sm text-muted-foreground">{selectedScenario.aprendizaje}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Preview */}
            {precioUsd && cantidad && (
              <Card className="bg-muted/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Vista Previa</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ingreso bruto (USD):</span>
                    <span className="font-medium">${(parseFloat(precioUsd) * parseInt(cantidad || '0')).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tipo de cambio:</span>
                    <span className="font-medium">${economicVars?.tipo_cambio || '17.50'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ingreso estimado (MXN):</span>
                    <span className="font-bold text-primary">
                      {formatCurrency(parseFloat(precioUsd || '0') * parseInt(cantidad || '0') * (economicVars?.tipo_cambio || 17.50))}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}

function IndicatorCard({ 
  label, 
  value, 
  tooltip 
}: { 
  label: string
  value: string
  tooltip: string 
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card className="cursor-help">
            <CardContent className="pt-4 pb-3">
              <p className="text-xs text-muted-foreground mb-1">{label}</p>
              <p className="font-bold text-foreground">{value}</p>
            </CardContent>
          </Card>
        </TooltipTrigger>
        <TooltipContent>
          <p className="max-w-xs">{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
