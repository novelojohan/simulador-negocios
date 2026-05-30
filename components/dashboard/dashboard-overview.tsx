'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Trophy, 
  PlayCircle,
  History,
  Target,
  Zap,
  ArrowRight,
  Package,
  Star,
  Award,
  Globe,
  Shield,
  Map,
  Truck
} from 'lucide-react'
import { Profile, Simulation, Achievement, UserAchievement, EconomicVariables } from '@/lib/types'
import { getUserLevel, formatCurrency } from '@/lib/simulation-engine'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

interface DashboardOverviewProps {
  profile: Profile | null
  simulations: Simulation[]
  userAchievements: UserAchievement[]
  allAchievements: Achievement[]
  economicVars: EconomicVariables | null
}

const ACHIEVEMENT_ICONS: Record<string, React.ReactNode> = {
  package: <Package className="h-5 w-5" />,
  star: <Star className="h-5 w-5" />,
  award: <Award className="h-5 w-5" />,
  trophy: <Trophy className="h-5 w-5" />,
  globe: <Globe className="h-5 w-5" />,
  shield: <Shield className="h-5 w-5" />,
  map: <Map className="h-5 w-5" />,
  truck: <Truck className="h-5 w-5" />,
}

const PIE_COLORS = ['#059669', '#3b82f6', '#f59e0b', '#8b5cf6']

export function DashboardOverview({
  profile,
  simulations,
  userAchievements,
  allAchievements,
  economicVars
}: DashboardOverviewProps) {
  const levelInfo = getUserLevel(profile?.puntos || 0)
  
  // Calculate statistics
  const totalSimulations = simulations.length
  const profitableSimulations = simulations.filter(s => Number(s.utilidad_neta) > 0).length
  const totalProfit = simulations.reduce((sum, s) => sum + Number(s.utilidad_neta), 0)
  const averageProfit = totalSimulations > 0 ? totalProfit / totalSimulations : 0

  // Prepare chart data
  const chartData = simulations
    .slice(0, 10)
    .reverse()
    .map((sim, index) => ({
      name: `Sim ${index + 1}`,
      utilidad: Number(sim.utilidad_neta),
      ingresos: Number(sim.ingreso_mxn),
    }))

  // Prepare scenario distribution data
  const scenarioCount = simulations.reduce((acc, sim) => {
    acc[sim.escenario] = (acc[sim.escenario] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const scenarioData = Object.entries(scenarioCount).map(([name, value]) => ({
    name: getScenarioLabel(name),
    value
  }))

  const unlockedAchievementIds = new Set(userAchievements.map(ua => ua.achievement_id))

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            ¡Bienvenido, {profile?.nombre || 'Estudiante'}!
          </h1>
          <p className="text-muted-foreground">
            {profile?.empresa_nombre || 'Mi Empresa Exportadora'}
          </p>
        </div>
        <Button size="lg" asChild>
          <Link href="/dashboard/simulador">
            <PlayCircle className="mr-2 h-5 w-5" />
            Nueva Simulación
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Puntos Totales"
          value={profile?.puntos || 0}
          icon={<Zap className="h-5 w-5" />}
          description={`Nivel ${levelInfo.nivel}: ${levelInfo.nombre}`}
          color="text-primary"
        />
        <StatCard
          title="Simulaciones"
          value={totalSimulations}
          icon={<History className="h-5 w-5" />}
          description={`${profitableSimulations} rentables`}
          color="text-blue-500"
        />
        <StatCard
          title="Utilidad Total"
          value={formatCurrency(totalProfit)}
          icon={totalProfit >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
          description="Acumulado"
          color={totalProfit >= 0 ? 'text-emerald-500' : 'text-rose-500'}
          isRaw
        />
        <StatCard
          title="Tipo de Cambio"
          value={`$${economicVars?.tipo_cambio || '17.50'}`}
          icon={<DollarSign className="h-5 w-5" />}
          description="MXN/USD actual"
          color="text-amber-500"
          isRaw
        />
      </div>

      {/* Level Progress */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Tu Progreso</CardTitle>
            <span className="text-sm text-muted-foreground">
              {profile?.puntos || 0} / {levelInfo.siguienteNivel} puntos
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Progress value={levelInfo.progreso} className="h-3" />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Nivel {levelInfo.nivel}: {levelInfo.nombre}
              </span>
              <span className="text-primary font-medium">
                {levelInfo.progreso}% para el siguiente nivel
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Profit Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Historial de Utilidades</CardTitle>
            <CardDescription>Últimas 10 simulaciones</CardDescription>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorUtilidad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [formatCurrency(value), 'Utilidad']}
                  />
                  <Area
                    type="monotone"
                    dataKey="utilidad"
                    stroke="var(--primary)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorUtilidad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Target className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Aún no tienes simulaciones</p>
                  <Button variant="link" asChild className="mt-2">
                    <Link href="/dashboard/simulador">Hacer tu primera simulación</Link>
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Scenario Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Escenarios Practicados</CardTitle>
            <CardDescription>Distribución por tipo de escenario</CardDescription>
          </CardHeader>
          <CardContent>
            {scenarioData.length > 0 ? (
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={scenarioData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {scenarioData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Target className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Practica diferentes escenarios</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Logros</CardTitle>
              <CardDescription>
                {userAchievements.length} de {allAchievements.length} desbloqueados
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/logros">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {allAchievements.slice(0, 4).map((achievement) => {
              const isUnlocked = unlockedAchievementIds.has(achievement.id)
              return (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg border text-center transition-all ${
                    isUnlocked 
                      ? 'bg-primary/10 border-primary/30' 
                      : 'bg-muted/50 border-border opacity-60'
                  }`}
                >
                  <div className={`mx-auto mb-2 p-3 rounded-full w-fit ${
                    isUnlocked ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>
                    {ACHIEVEMENT_ICONS[achievement.icono] || <Trophy className="h-5 w-5" />}
                  </div>
                  <p className="font-medium text-sm">{achievement.nombre}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {isUnlocked ? 'Desbloqueado' : `${achievement.puntos_requeridos} pts`}
                  </p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Simulations */}
      {simulations.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Simulaciones Recientes</CardTitle>
                <CardDescription>Tus últimas operaciones de exportación</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/historial">
                  Ver historial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {simulations.slice(0, 3).map((sim) => (
                <div
                  key={sim.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border/50"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${Number(sim.utilidad_neta) >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                      {Number(sim.utilidad_neta) >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-medium">{sim.pais_destino}</p>
                      <p className="text-sm text-muted-foreground">
                        {getScenarioLabel(sim.escenario)} • {sim.cantidad} unidades
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${Number(sim.utilidad_neta) >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {formatCurrency(Number(sim.utilidad_neta))}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      +{sim.puntos_ganados} pts
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  description,
  color,
  isRaw = false
}: {
  title: string
  value: string | number
  icon: React.ReactNode
  description: string
  color: string
  isRaw?: boolean
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className={`text-2xl font-bold ${isRaw ? '' : color}`}>
              {isRaw ? value : value.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </div>
          <div className={`p-2 rounded-lg bg-muted ${color}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function getScenarioLabel(scenario: string): string {
  const labels: Record<string, string> = {
    estabilidad_tmec: 'T-MEC Estable',
    depreciacion_peso: 'Depreciación',
    sin_tratado: 'Sin Tratado',
    crisis_logistica: 'Crisis Logística'
  }
  return labels[scenario] || scenario
}
