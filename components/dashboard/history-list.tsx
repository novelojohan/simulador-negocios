'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  History, 
  TrendingUp, 
  TrendingDown, 
  Search,
  Filter,
  Calendar,
  Ship,
  Plane,
  Truck,
  FileDown
} from 'lucide-react'
import { Simulation } from '@/lib/types'
import { formatCurrency } from '@/lib/simulation-engine'

interface HistoryListProps {
  simulations: Simulation[]
}

export function HistoryList({ simulations }: HistoryListProps) {
  const [filter, setFilter] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filteredSimulations = simulations.filter(sim => {
    const matchesFilter = filter === 'all' 
      || (filter === 'profitable' && Number(sim.utilidad_neta) > 0)
      || (filter === 'loss' && Number(sim.utilidad_neta) <= 0)
      || sim.escenario === filter
    
    const matchesSearch = sim.pais_destino.toLowerCase().includes(search.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const totalProfit = simulations.reduce((sum, s) => sum + Number(s.utilidad_neta), 0)
  const profitableCount = simulations.filter(s => Number(s.utilidad_neta) > 0).length
  const totalPoints = simulations.reduce((sum, s) => sum + s.puntos_ganados, 0)

  const getLogisticsIcon = (method: string) => {
    switch (method) {
      case 'maritimo': return <Ship className="h-4 w-4 text-blue-500" />
      case 'aereo': return <Plane className="h-4 w-4 text-purple-500" />
      case 'terrestre': return <Truck className="h-4 w-4 text-amber-500" />
      default: return <Ship className="h-4 w-4" />
    }
  }

  const getScenarioLabel = (scenario: string): string => {
    const labels: Record<string, string> = {
      estabilidad_tmec: 'T-MEC Estable',
      depreciacion_peso: 'Depreciación',
      sin_tratado: 'Sin Tratado',
      crisis_logistica: 'Crisis Logística'
    }
    return labels[scenario] || scenario
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Historial de Simulaciones</h1>
        <p className="text-muted-foreground">
          Revisa y analiza tus operaciones de exportación anteriores
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Simulaciones</p>
            <p className="text-2xl font-bold">{simulations.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Rentables</p>
            <p className="text-2xl font-bold text-emerald-500">{profitableCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Utilidad Total</p>
            <p className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {formatCurrency(totalProfit)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Puntos Ganados</p>
            <p className="text-2xl font-bold text-primary">{totalPoints}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por país..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filtrar por..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="profitable">Rentables</SelectItem>
                <SelectItem value="loss">Con pérdidas</SelectItem>
                <SelectItem value="estabilidad_tmec">T-MEC Estable</SelectItem>
                <SelectItem value="depreciacion_peso">Depreciación</SelectItem>
                <SelectItem value="sin_tratado">Sin Tratado</SelectItem>
                <SelectItem value="crisis_logistica">Crisis Logística</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Simulations List */}
      {filteredSimulations.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <History className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="font-medium mb-2">No hay simulaciones</h3>
            <p className="text-sm text-muted-foreground">
              {simulations.length === 0 
                ? 'Aún no has realizado ninguna simulación'
                : 'No se encontraron simulaciones con los filtros aplicados'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredSimulations.map((sim) => (
            <Card key={sim.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left side - Main info */}
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${Number(sim.utilidad_neta) >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                      {Number(sim.utilidad_neta) >= 0 ? <TrendingUp className="h-6 w-6" /> : <TrendingDown className="h-6 w-6" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{sim.pais_destino}</h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mt-1">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(sim.created_at)}
                        </span>
                        <span className="text-border">•</span>
                        <span className="inline-flex items-center gap-1">
                          {getLogisticsIcon(sim.metodo_logistico)}
                          {sim.metodo_logistico.charAt(0).toUpperCase() + sim.metodo_logistico.slice(1)}
                        </span>
                        <span className="text-border">•</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          sim.escenario === 'estabilidad_tmec' ? 'bg-emerald-100 text-emerald-700' :
                          sim.escenario === 'depreciacion_peso' ? 'bg-amber-100 text-amber-700' :
                          sim.escenario === 'sin_tratado' ? 'bg-rose-100 text-rose-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {getScenarioLabel(sim.escenario)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right side - Numbers */}
                  <div className="flex flex-wrap items-center gap-6 md:gap-8">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Cantidad</p>
                      <p className="font-semibold">{sim.cantidad.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Precio USD</p>
                      <p className="font-semibold">${Number(sim.precio_usd).toFixed(2)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Ingresos</p>
                      <p className="font-semibold text-blue-600">{formatCurrency(Number(sim.ingreso_mxn))}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Costos</p>
                      <p className="font-semibold">{formatCurrency(Number(sim.costo_total))}</p>
                    </div>
                    <div className="text-center min-w-[100px]">
                      <p className="text-xs text-muted-foreground">Utilidad</p>
                      <p className={`font-bold text-lg ${Number(sim.utilidad_neta) >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {formatCurrency(Number(sim.utilidad_neta))}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Puntos</p>
                      <p className="font-semibold text-primary">+{sim.puntos_ganados}</p>
                    </div>
                  </div>
                </div>

                {/* Additional details */}
                <div className="mt-4 pt-4 border-t grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Tipo de Cambio</p>
                    <p className="font-medium">${Number(sim.tipo_cambio_usado).toFixed(4)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Costo Producción</p>
                    <p className="font-medium">{formatCurrency(Number(sim.costo_produccion))}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Costo Logística</p>
                    <p className="font-medium">{formatCurrency(Number(sim.costo_logistica))}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Arancel</p>
                    <p className="font-medium">{formatCurrency(Number(sim.costo_arancel))}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Tratado Comercial</p>
                    <p className="font-medium">{sim.tiene_tratado ? 'Sí' : 'No'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
