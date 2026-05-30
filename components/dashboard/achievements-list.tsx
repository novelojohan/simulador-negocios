'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  Trophy, 
  Package, 
  Star, 
  Award, 
  Globe, 
  Shield, 
  Map, 
  Truck,
  Lock,
  Check
} from 'lucide-react'
import { Profile, Achievement, UserAchievement, Simulation } from '@/lib/types'
import { getUserLevel } from '@/lib/simulation-engine'

interface AchievementsListProps {
  profile: Profile | null
  achievements: Achievement[]
  userAchievements: UserAchievement[]
  simulations: Simulation[]
}

const ACHIEVEMENT_ICONS: Record<string, React.ReactNode> = {
  package: <Package className="h-6 w-6" />,
  star: <Star className="h-6 w-6" />,
  award: <Award className="h-6 w-6" />,
  trophy: <Trophy className="h-6 w-6" />,
  globe: <Globe className="h-6 w-6" />,
  shield: <Shield className="h-6 w-6" />,
  map: <Map className="h-6 w-6" />,
  truck: <Truck className="h-6 w-6" />,
}

export function AchievementsList({ 
  profile, 
  achievements, 
  userAchievements,
  simulations 
}: AchievementsListProps) {
  const levelInfo = getUserLevel(profile?.puntos || 0)
  const unlockedIds = new Set(userAchievements.map(ua => ua.achievement_id))

  // Calculate progress for special achievements
  const tmecExports = simulations.filter(s => s.tiene_tratado).length
  const uniqueCountries = new Set(simulations.map(s => s.pais_destino)).size
  const uniqueLogistics = new Set(simulations.map(s => s.metodo_logistico)).size
  const crisisProfitable = simulations.filter(
    s => s.escenario === 'crisis_logistica' && Number(s.utilidad_neta) > 0
  ).length

  const getAchievementProgress = (achievement: Achievement): { current: number; target: number; percentage: number } => {
    const points = profile?.puntos || 0
    
    switch (achievement.codigo) {
      case 'primera_exportacion':
        return { current: simulations.length, target: 1, percentage: simulations.length >= 1 ? 100 : 0 }
      case 'exportador_novato':
        return { current: points, target: 100, percentage: Math.min(100, (points / 100) * 100) }
      case 'exportador_intermedio':
        return { current: points, target: 500, percentage: Math.min(100, (points / 500) * 100) }
      case 'exportador_experto':
        return { current: points, target: 1000, percentage: Math.min(100, (points / 1000) * 100) }
      case 'maestro_tmec':
        return { current: tmecExports, target: 5, percentage: Math.min(100, (tmecExports / 5) * 100) }
      case 'crisis_superada':
        return { current: crisisProfitable, target: 1, percentage: crisisProfitable >= 1 ? 100 : 0 }
      case 'diversificador':
        return { current: uniqueCountries, target: 3, percentage: Math.min(100, (uniqueCountries / 3) * 100) }
      case 'logistico_eficiente':
        return { current: uniqueLogistics, target: 3, percentage: Math.min(100, (uniqueLogistics / 3) * 100) }
      default:
        return { current: 0, target: 1, percentage: 0 }
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Logros y Progreso</h1>
        <p className="text-muted-foreground">
          Desbloquea logros completando simulaciones y alcanzando metas
        </p>
      </div>

      {/* Level Progress */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-primary rounded-xl text-primary-foreground">
                <Trophy className="h-8 w-8" />
              </div>
              <div>
                <CardTitle className="text-2xl">Nivel {levelInfo.nivel}: {levelInfo.nombre}</CardTitle>
                <CardDescription className="text-base">
                  {profile?.puntos || 0} puntos totales
                </CardDescription>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm text-muted-foreground">Siguiente nivel</p>
              <p className="text-2xl font-bold text-primary">{levelInfo.siguienteNivel} pts</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Progress value={levelInfo.progreso} className="h-4" />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {levelInfo.progreso}% completado
              </span>
              <span className="text-primary font-medium">
                {levelInfo.siguienteNivel - (profile?.puntos || 0)} pts para el siguiente nivel
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-4xl font-bold text-primary">{userAchievements.length}</p>
            <p className="text-sm text-muted-foreground">Logros Desbloqueados</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-4xl font-bold">{achievements.length - userAchievements.length}</p>
            <p className="text-sm text-muted-foreground">Por Desbloquear</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-4xl font-bold">{simulations.length}</p>
            <p className="text-sm text-muted-foreground">Simulaciones</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-4xl font-bold">{uniqueCountries}</p>
            <p className="text-sm text-muted-foreground">Países Exportados</p>
          </CardContent>
        </Card>
      </div>

      {/* Achievements Grid */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Todos los Logros</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement) => {
            const isUnlocked = unlockedIds.has(achievement.id)
            const progress = getAchievementProgress(achievement)
            const userAchievement = userAchievements.find(ua => ua.achievement_id === achievement.id)

            return (
              <Card 
                key={achievement.id}
                className={`transition-all ${
                  isUnlocked 
                    ? 'bg-primary/5 border-primary/30' 
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className={`p-4 rounded-xl shrink-0 ${
                      isUnlocked 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {ACHIEVEMENT_ICONS[achievement.icono] || <Trophy className="h-6 w-6" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{achievement.nombre}</h3>
                        {isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                            <Check className="h-3 w-3" />
                            Desbloqueado
                          </span>
                        ) : (
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {achievement.descripcion}
                      </p>

                      {/* Progress */}
                      {!isUnlocked && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Progreso</span>
                            <span className="font-medium">{progress.current} / {progress.target}</span>
                          </div>
                          <Progress value={progress.percentage} className="h-2" />
                        </div>
                      )}

                      {isUnlocked && userAchievement && (
                        <p className="text-xs text-muted-foreground">
                          Desbloqueado el {new Date(userAchievement.unlocked_at).toLocaleDateString('es-MX', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
