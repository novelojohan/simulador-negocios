import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Globe, 
  TrendingUp, 
  Ship, 
  FileText, 
  Trophy, 
  BookOpen,
  ArrowRight,
  BarChart3,
  Shield,
  Zap
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <Globe className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Simulador de Negocios</h1>
              <p className="text-xs text-muted-foreground">Internacionales</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Iniciar Sesión</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/registro">Registrarse</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm text-primary font-medium mb-6">
              <Zap className="h-4 w-4" />
              Plataforma Educativa Interactiva
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Aprende negocios internacionales mediante{' '}
              <span className="text-primary">simulaciones interactivas</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Conviértete en un experto en exportación. Toma decisiones estratégicas, 
              comprende el tipo de cambio, aranceles y logística internacional en un 
              ambiente gamificado y educativo.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="text-lg px-8">
                <Link href="/auth/registro">
                  Comenzar Ahora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8">
                <Link href="/glosario">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Ver Glosario
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              ¿Qué aprenderás?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Desarrolla habilidades prácticas en comercio internacional a través de simulaciones realistas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <FeatureCard
              icon={<TrendingUp className="h-6 w-6" />}
              title="Tipo de Cambio"
              description="Comprende cómo las fluctuaciones cambiarias afectan tus exportaciones y cómo manejar el riesgo cambiario."
              color="bg-emerald-500"
            />
            <FeatureCard
              icon={<FileText className="h-6 w-6" />}
              title="Aranceles"
              description="Aprende sobre impuestos al comercio exterior y cómo los tratados comerciales pueden reducirlos."
              color="bg-blue-500"
            />
            <FeatureCard
              icon={<Ship className="h-6 w-6" />}
              title="Logística Internacional"
              description="Explora las diferentes opciones de transporte y sus implicaciones en costos y tiempos."
              color="bg-amber-500"
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="Tratados Comerciales"
              description="Descubre los beneficios del T-MEC y otros acuerdos comerciales de México con el mundo."
              color="bg-purple-500"
            />
            <FeatureCard
              icon={<BarChart3 className="h-6 w-6" />}
              title="Análisis Financiero"
              description="Desarrolla habilidades para calcular costos, ingresos y utilidades en operaciones de exportación."
              color="bg-rose-500"
            />
            <FeatureCard
              icon={<Trophy className="h-6 w-6" />}
              title="Gamificación"
              description="Gana puntos, desbloquea logros y sube de nivel mientras aprendes de forma divertida."
              color="bg-teal-500"
            />
          </div>
        </div>
      </section>

      {/* Scenarios Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Escenarios Económicos Realistas
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experimenta diferentes condiciones del mercado y aprende a tomar decisiones estratégicas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <ScenarioCard
              title="Estabilidad con T-MEC"
              description="Exporta a Estados Unidos y Canadá sin aranceles bajo condiciones estables."
              tag="Nivel Básico"
              tagColor="bg-emerald-500"
            />
            <ScenarioCard
              title="Depreciación del Peso"
              description="Navega un escenario donde el peso mexicano se deprecia frente al dólar."
              tag="Nivel Intermedio"
              tagColor="bg-amber-500"
            />
            <ScenarioCard
              title="Mercado Sin Tratado"
              description="Enfrenta aranceles del 20% al exportar a países sin acuerdo comercial."
              tag="Nivel Intermedio"
              tagColor="bg-rose-500"
            />
            <ScenarioCard
              title="Crisis Logística"
              description="Maneja una situación de crisis con costos de transporte elevados."
              tag="Nivel Avanzado"
              tagColor="bg-purple-500"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para convertirte en un experto en exportación?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Únete a miles de estudiantes que ya están aprendiendo negocios internacionales 
            de forma práctica e interactiva.
          </p>
          <Button size="lg" variant="secondary" asChild className="text-lg px-8">
            <Link href="/auth/registro">
              Crear Cuenta Gratis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Globe className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">
                Simulador Web de Negocios Internacionales
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/glosario" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Glosario
              </Link>
              <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Iniciar Sesión
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  color 
}: { 
  icon: React.ReactNode
  title: string
  description: string
  color: string
}) {
  return (
    <Card className="border-border/50 hover:border-primary/30 transition-colors">
      <CardHeader>
        <div className={`p-3 rounded-lg w-fit ${color} text-white mb-2`}>
          {icon}
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardContent>
    </Card>
  )
}

function ScenarioCard({ 
  title, 
  description, 
  tag, 
  tagColor 
}: { 
  title: string
  description: string
  tag: string
  tagColor: string
}) {
  return (
    <Card className="border-border/50 hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          <span className={`px-2 py-1 text-xs font-medium text-white rounded-full ${tagColor}`}>
            {tag}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  )
}
