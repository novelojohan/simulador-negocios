import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Globe, Mail, CheckCircle2 } from 'lucide-react'

export default function RegistroExitosoPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="p-3 bg-primary rounded-xl">
            <Globe className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Simulador de Negocios</h1>
            <p className="text-sm text-muted-foreground">Internacionales</p>
          </div>
        </div>

        <Card className="border-border/50 shadow-lg text-center">
          <CardHeader>
            <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
              <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl">¡Registro Exitoso!</CardTitle>
            <CardDescription className="text-base">
              Tu cuenta ha sido creada correctamente
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Mail className="h-5 w-5 text-primary" />
                <span className="font-medium">Revisa tu correo electrónico</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Te hemos enviado un enlace de confirmación. Haz clic en él para activar tu cuenta y comenzar a usar el simulador.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Si no recibes el correo en unos minutos, revisa tu carpeta de spam.
              </p>
              
              <Button asChild className="w-full">
                <Link href="/auth/login">
                  Ir a Iniciar Sesión
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
