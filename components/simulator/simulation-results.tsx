'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  XCircle,
  DollarSign,
  Package,
  Ship,
  FileText,
  Percent,
  Calculator,
  ArrowRight,
  RotateCcw,
  Loader2,
  Lightbulb,
  BookOpen
} from 'lucide-react'
import { SimulationInput, SimulationResult, Scenario } from '@/lib/types'
import { formatCurrency, formatPercentage } from '@/lib/simulation-engine'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts'

interface SimulationResultsProps {
  results: SimulationResult
  input: SimulationInput
  scenario: Scenario
  onSave: () => void
  onReset: () => void
  loading: boolean
}

export function SimulationResults({ 
  results, 
  input, 
  scenario, 
  onSave, 
  onReset,
  loading 
}: SimulationResultsProps) {
  const costBreakdown = [
    { name: 'Producción', value: results.costoProduccion, color: '#3b82f6' },
    { name: 'Logística', value: results.costoLogistica, color: '#8b5cf6' },
    { name: 'Arancel', value: results.costoArancel, color: '#f59e0b' },
    { name: 'Comisión', value: results.costoComision, color: '#ec4899' },
  ]

  const financialSummary = [
    { name: 'Ingresos', value: results.ingresoMxn },
    { name: 'Costos', value: -results.costoTotal },
    { name: 'Utilidad', value: results.utilidadNeta },
  ]

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header with Result */}
      <div className={`p-6 rounded-2xl ${results.esRentable ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-rose-500/10 border border-rose-500/30'}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`p-4 rounded-xl ${results.esRentable ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
              {results.esRentable ? <TrendingUp className="h-8 w-8" /> : <TrendingDown className="h-8 w-8" />}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                {results.esRentable ? '¡Operación Rentable!' : 'Operación con Pérdidas'}
              </h1>
              <p className="text-muted-foreground">
                Exportación a {input.paisDestino} • {input.cantidad} unidades
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Utilidad Neta</p>
            <p className={`text-3xl md:text-4xl font-bold ${results.esRentable ? 'text-emerald-600' : 'text-rose-600'}`}>
              {formatCurrency(results.utilidadNeta)}
            </p>
            <p className="text-sm text-muted-foreground">
              Margen: {results.margenUtilidad.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Points Earned */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg text-primary-foreground">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Puntos ganados en esta simulación</p>
                <p className="text-sm text-muted-foreground">Sigue practicando para subir de nivel</p>
              </div>
            </div>
            <div className="text-2xl font-bold text-primary">+{results.puntosGanados} pts</div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Details Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultCard
          icon={<DollarSign className="h-5 w-5" />}
          label="Ingresos Totales"
          value={formatCurrency(results.ingresoMxn)}
          subtitle={`${input.precioUsd} USD × ${input.cantidad} × ${results.tipoCambioUsado.toFixed(2)}`}
          color="text-emerald-500"
        />
        <ResultCard
          icon={<Package className="h-5 w-5" />}
          label="Costo Producción"
          value={formatCurrency(results.costoProduccion)}
          subtitle={`$150 MXN × ${input.cantidad} unidades`}
          color="text-blue-500"
        />
        <ResultCard
          icon={<Ship className="h-5 w-5" />}
          label="Costo Logística"
          value={formatCurrency(results.costoLogistica)}
          subtitle={`Transporte ${input.metodoLogistico}`}
          color="text-purple-500"
        />
        <ResultCard
          icon={<FileText className="h-5 w-5" />}
          label="Arancel"
          value={formatCurrency(results.costoArancel)}
          subtitle={input.tieneTratado ? 'Con tratado comercial' : 'Sin tratado comercial'}
          color="text-amber-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Cost Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Desglose de Costos</CardTitle>
            <CardDescription>Distribución de los costos totales</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={costBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {costBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {costBreakdown.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm">{item.name}: {formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Financial Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resumen Financiero</CardTitle>
            <CardDescription>Ingresos vs Costos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={financialSummary} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  type="number" 
                  tickFormatter={(value) => `$${(Math.abs(value)/1000).toFixed(0)}k`}
                />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip formatter={(value: number) => formatCurrency(Math.abs(value))} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {financialSummary.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.value >= 0 ? '#059669' : '#dc2626'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            
            {/* Summary Details */}
            <div className="mt-4 pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span>Costo Total:</span>
                <span className="font-medium">{formatCurrency(results.costoTotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Comisión:</span>
                <span className="font-medium">{formatCurrency(results.costoComision)}</span>
              </div>
              {results.variacionTipoCambio !== 0 && (
                <div className="flex justify-between text-sm">
                  <span>Variación Tipo de Cambio:</span>
                  <span className={`font-medium ${results.variacionTipoCambio > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {formatPercentage(results.variacionTipoCambio)}
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Educational Feedback */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            Retroalimentación Educativa
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">Escenario: {scenario.nombre}</h4>
            <p className="text-sm text-muted-foreground mb-4">{scenario.explicacionEconomica}</p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h5 className="text-sm font-medium mb-1">¿Qué pasó con tus costos?</h5>
                <p className="text-sm text-muted-foreground">{scenario.cambiosCostos}</p>
              </div>
              <div>
                <h5 className="text-sm font-medium mb-1">Efecto en exportaciones</h5>
                <p className="text-sm text-muted-foreground">{scenario.efectoExportaciones}</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-start gap-3">
              <BookOpen className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-primary mb-1">Aprendizaje Clave</h4>
                <p className="text-sm">{scenario.aprendizaje}</p>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-2">
            <h4 className="font-medium">Recomendaciones Estratégicas:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              {results.costoArancel > 0 && (
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                  <span>Considera exportar a países con tratado comercial para reducir aranceles</span>
                </li>
              )}
              {results.costoLogistica > results.costoProduccion * 0.5 && (
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                  <span>El costo logístico es alto. Evalúa métodos de transporte alternativos</span>
                </li>
              )}
              {results.margenUtilidad < 10 && results.esRentable && (
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                  <span>Tu margen es bajo. Considera aumentar el precio o reducir costos</span>
                </li>
              )}
              {results.margenUtilidad > 20 && (
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                  <span>Excelente margen de utilidad. Esta operación es muy rentable</span>
                </li>
              )}
              {!results.esRentable && (
                <li className="flex items-start gap-2">
                  <XCircle className="h-4 w-4 text-rose-500 mt-0.5" />
                  <span>Esta operación genera pérdidas. Revisa tus precios y costos</span>
                </li>
              )}
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Formulas Used */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            Fórmulas Utilizadas
          </CardTitle>
          <CardDescription>Matemáticas detrás del cálculo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-muted rounded-lg font-mono">
              <p className="text-muted-foreground mb-1">Ingreso (MXN)</p>
              <p>= Precio × Cantidad × Tipo de cambio</p>
              <p className="text-primary mt-1">
                = ${input.precioUsd} × {input.cantidad} × {results.tipoCambioUsado.toFixed(2)}
              </p>
              <p className="font-bold">= {formatCurrency(results.ingresoMxn)}</p>
            </div>
            <div className="p-3 bg-muted rounded-lg font-mono">
              <p className="text-muted-foreground mb-1">Costo Total</p>
              <p>= Producción + Logística + Comisión + Arancel</p>
              <p className="text-primary mt-1">
                = {formatCurrency(results.costoProduccion)} + {formatCurrency(results.costoLogistica)} + {formatCurrency(results.costoComision)} + {formatCurrency(results.costoArancel)}
              </p>
              <p className="font-bold">= {formatCurrency(results.costoTotal)}</p>
            </div>
            <div className="p-3 bg-muted rounded-lg font-mono">
              <p className="text-muted-foreground mb-1">Utilidad Neta</p>
              <p>= Ingreso − Costos totales</p>
              <p className="text-primary mt-1">
                = {formatCurrency(results.ingresoMxn)} − {formatCurrency(results.costoTotal)}
              </p>
              <p className={`font-bold ${results.esRentable ? 'text-emerald-600' : 'text-rose-600'}`}>
                = {formatCurrency(results.utilidadNeta)}
              </p>
            </div>
            <div className="p-3 bg-muted rounded-lg font-mono">
              <p className="text-muted-foreground mb-1">Margen de Utilidad</p>
              <p>= (Utilidad ÷ Ingreso) × 100</p>
              <p className="text-primary mt-1">
                = ({formatCurrency(results.utilidadNeta)} ÷ {formatCurrency(results.ingresoMxn)}) × 100
              </p>
              <p className="font-bold">= {results.margenUtilidad.toFixed(2)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={onSave} size="lg" className="flex-1" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <CheckCircle2 className="mr-2 h-5 w-5" />
              Guardar y Continuar
            </>
          )}
        </Button>
        <Button onClick={onReset} variant="outline" size="lg" className="flex-1">
          <RotateCcw className="mr-2 h-5 w-5" />
          Nueva Simulación
        </Button>
      </div>
    </div>
  )
}

function ResultCard({
  icon,
  label,
  value,
  subtitle,
  color
}: {
  icon: React.ReactNode
  label: string
  value: string
  subtitle: string
  color: string
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-xl font-bold">{value}</p>
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <div className={`p-2 rounded-lg bg-muted ${color}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
