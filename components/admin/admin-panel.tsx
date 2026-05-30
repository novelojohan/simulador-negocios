'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { 
  Settings, 
  DollarSign, 
  Percent, 
  Ship, 
  Plane, 
  Truck,
  Save,
  Loader2,
  ArrowLeft,
  RefreshCw,
  Globe
} from 'lucide-react'
import { EconomicVariables } from '@/lib/types'

interface AdminPanelProps {
  economicVars: EconomicVariables | null
  isAdmin?: boolean
}

export function AdminPanel({ economicVars, isAdmin }: AdminPanelProps) {
  const router = useRouter()
  const supabase = createClient()
  
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    tipo_cambio: economicVars?.tipo_cambio?.toString() || '17.50',
    arancel_sin_tratado: ((economicVars?.arancel_sin_tratado || 0.20) * 100).toString(),
    arancel_con_tratado: ((economicVars?.arancel_con_tratado || 0) * 100).toString(),
    costo_logistica_maritimo: economicVars?.costo_logistica_maritimo?.toString() || '3500',
    costo_logistica_aereo: economicVars?.costo_logistica_aereo?.toString() || '8500',
    costo_logistica_terrestre: economicVars?.costo_logistica_terrestre?.toString() || '2000',
    comision_porcentaje: ((economicVars?.comision_porcentaje || 0.03) * 100).toString(),
  })

  const handleSave = async () => {
    setLoading(true)

    try {
      const { error } = await supabase
        .from('economic_variables')
        .update({
          tipo_cambio: parseFloat(formData.tipo_cambio),
          arancel_sin_tratado: parseFloat(formData.arancel_sin_tratado) / 100,
          arancel_con_tratado: parseFloat(formData.arancel_con_tratado) / 100,
          costo_logistica_maritimo: parseFloat(formData.costo_logistica_maritimo),
          costo_logistica_aereo: parseFloat(formData.costo_logistica_aereo),
          costo_logistica_terrestre: parseFloat(formData.costo_logistica_terrestre),
          comision_porcentaje: parseFloat(formData.comision_porcentaje) / 100,
        })
        .eq('id', economicVars?.id)

      if (error) throw error

      toast.success('Variables actualizadas correctamente')
      router.refresh()
    } catch (error) {
      console.error('Error updating economic variables:', error)
      toast.error('Error al actualizar las variables')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      tipo_cambio: '17.50',
      arancel_sin_tratado: '20',
      arancel_con_tratado: '0',
      costo_logistica_maritimo: '3500',
      costo_logistica_aereo: '8500',
      costo_logistica_terrestre: '2000',
      comision_porcentaje: '3',
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Globe className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-foreground">Panel de Administración</h1>
                <p className="text-xs text-muted-foreground">Variables Económicas</p>
              </div>
            </Link>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Dashboard
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
          {/* Warning for non-admins */}
          {!isAdmin && (
            <Card className="border-amber-500/50 bg-amber-500/10">
              <CardContent className="pt-4">
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  <strong>Nota:</strong> Actualmente tienes acceso de visualización. Para hacer cambios permanentes, 
                  contacta al administrador para obtener permisos de edición.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Page Header */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Configuración de Variables Económicas
            </h1>
            <p className="text-muted-foreground">
              Modifica los parámetros económicos que afectan las simulaciones de exportación
            </p>
          </div>

          {/* Exchange Rate */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Tipo de Cambio
              </CardTitle>
              <CardDescription>
                Precio del dólar estadounidense en pesos mexicanos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="tipo_cambio">MXN / USD</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                  <Input
                    id="tipo_cambio"
                    type="number"
                    step="0.0001"
                    min="0"
                    value={formData.tipo_cambio}
                    onChange={(e) => setFormData({ ...formData, tipo_cambio: e.target.value })}
                    className="pl-8"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tariffs */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="h-5 w-5 text-primary" />
                Aranceles
              </CardTitle>
              <CardDescription>
                Impuestos aplicados a las exportaciones según tratados comerciales
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="arancel_sin_tratado">Sin Tratado Comercial (%)</Label>
                  <div className="relative">
                    <Input
                      id="arancel_sin_tratado"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={formData.arancel_sin_tratado}
                      onChange={(e) => setFormData({ ...formData, arancel_sin_tratado: e.target.value })}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="arancel_con_tratado">Con Tratado Comercial (%)</Label>
                  <div className="relative">
                    <Input
                      id="arancel_con_tratado"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={formData.arancel_con_tratado}
                      onChange={(e) => setFormData({ ...formData, arancel_con_tratado: e.target.value })}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Logistics Costs */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ship className="h-5 w-5 text-primary" />
                Costos Logísticos
              </CardTitle>
              <CardDescription>
                Costos base de transporte por método (en MXN)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="costo_maritimo" className="flex items-center gap-2">
                    <Ship className="h-4 w-4 text-blue-500" />
                    Marítimo
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="costo_maritimo"
                      type="number"
                      min="0"
                      value={formData.costo_logistica_maritimo}
                      onChange={(e) => setFormData({ ...formData, costo_logistica_maritimo: e.target.value })}
                      className="pl-8"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="costo_aereo" className="flex items-center gap-2">
                    <Plane className="h-4 w-4 text-purple-500" />
                    Aéreo
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="costo_aereo"
                      type="number"
                      min="0"
                      value={formData.costo_logistica_aereo}
                      onChange={(e) => setFormData({ ...formData, costo_logistica_aereo: e.target.value })}
                      className="pl-8"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="costo_terrestre" className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-amber-500" />
                    Terrestre
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="costo_terrestre"
                      type="number"
                      min="0"
                      value={formData.costo_logistica_terrestre}
                      onChange={(e) => setFormData({ ...formData, costo_logistica_terrestre: e.target.value })}
                      className="pl-8"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Commission */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                Comisión
              </CardTitle>
              <CardDescription>
                Porcentaje de comisión por servicios de intermediación
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="comision">Porcentaje de Comisión</Label>
                <div className="relative">
                  <Input
                    id="comision"
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={formData.comision_porcentaje}
                    onChange={(e) => setFormData({ ...formData, comision_porcentaje: e.target.value })}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            <Button onClick={handleSave} className="flex-1" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Guardar Cambios
                </>
              )}
            </Button>
            <Button onClick={handleReset} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Restaurar Valores
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
