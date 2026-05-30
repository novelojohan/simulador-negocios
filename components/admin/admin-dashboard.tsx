'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  Globe,
  Users,
  Settings,
  TrendingUp,
  BarChart3,
  Shield,
  ArrowLeft,
  Save,
  UserCog,
  Loader2
} from 'lucide-react'
import type { JWTPayload } from '@/lib/auth'

interface Usuario {
  id: string
  nombre: string
  email: string
  rol: string
  created_at: string
}

interface Escenario {
  id: number
  nombre: string
  descripcion: string
  tipo_cambio: number
  tasa_arancelaria: number
  costo_logistico: number
  activo: boolean
}

interface Configuracion {
  clave: string
  valor: string
}

interface AdminDashboardProps {
  usuarios: Usuario[]
  escenarios: Escenario[]
  configuracion: Configuracion[]
  totalSimulaciones: number
  currentUser: JWTPayload
}

export function AdminDashboard({
  usuarios: initialUsuarios,
  escenarios: initialEscenarios,
  configuracion: initialConfiguracion,
  totalSimulaciones,
  currentUser
}: AdminDashboardProps) {
  const [usuarios, setUsuarios] = useState(initialUsuarios)
  const [escenarios, setEscenarios] = useState(initialEscenarios)
  const [configuracion, setConfiguracion] = useState(initialConfiguracion)
  const [loading, setLoading] = useState<string | null>(null)

  const handleRoleChange = async (userId: string, newRole: string) => {
    if (userId === currentUser.userId) {
      toast.error('No puedes cambiar tu propio rol')
      return
    }

    setLoading(userId)
    try {
      const response = await fetch('/api/admin/usuarios', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, rol: newRole })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Error al actualizar rol')
      }

      setUsuarios(usuarios.map(u => 
        u.id === userId ? { ...u, rol: newRole } : u
      ))
      toast.success('Rol actualizado correctamente')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al actualizar rol')
    } finally {
      setLoading(null)
    }
  }

  const handleConfigUpdate = async (clave: string, valor: string) => {
    setLoading(clave)
    try {
      const response = await fetch('/api/admin/configuracion', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clave, valor })
      })

      if (!response.ok) {
        throw new Error('Error al actualizar configuración')
      }

      setConfiguracion(configuracion.map(c =>
        c.clave === clave ? { ...c, valor } : c
      ))
      toast.success('Configuración actualizada')
    } catch {
      toast.error('Error al actualizar configuración')
    } finally {
      setLoading(null)
    }
  }

  const handleEscenarioUpdate = async (escenario: Escenario) => {
    setLoading(`escenario-${escenario.id}`)
    try {
      const response = await fetch('/api/admin/escenarios', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(escenario)
      })

      if (!response.ok) {
        throw new Error('Error al actualizar escenario')
      }

      toast.success('Escenario actualizado')
    } catch {
      toast.error('Error al actualizar escenario')
    } finally {
      setLoading(null)
    }
  }

  const getConfigValue = (clave: string) => {
    return configuracion.find(c => c.clave === clave)?.valor || ''
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm">Volver al Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg">
                  <Shield className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-bold text-foreground text-sm">Panel de Administración</h1>
                  <p className="text-xs text-muted-foreground">Gestión del simulador</p>
                </div>
              </div>
            </div>
            <Badge variant="outline" className="gap-1">
              <Shield className="h-3 w-3" />
              {currentUser.nombre}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Usuarios</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usuarios.length}</div>
              <p className="text-xs text-muted-foreground">
                {usuarios.filter(u => u.rol === 'admin').length} administradores
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Escenarios</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{escenarios.length}</div>
              <p className="text-xs text-muted-foreground">
                {escenarios.filter(e => e.activo).length} activos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Simulaciones</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSimulaciones}</div>
              <p className="text-xs text-muted-foreground">Total realizadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">TC Base</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${getConfigValue('tipo_cambio_base')}</div>
              <p className="text-xs text-muted-foreground">MXN/USD</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="usuarios" className="space-y-4">
          <TabsList>
            <TabsTrigger value="usuarios" className="gap-2">
              <Users className="h-4 w-4" />
              Usuarios
            </TabsTrigger>
            <TabsTrigger value="escenarios" className="gap-2">
              <Globe className="h-4 w-4" />
              Escenarios
            </TabsTrigger>
            <TabsTrigger value="configuracion" className="gap-2">
              <Settings className="h-4 w-4" />
              Configuración
            </TabsTrigger>
          </TabsList>

          {/* Usuarios Tab */}
          <TabsContent value="usuarios">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCog className="h-5 w-5" />
                  Gestión de Usuarios
                </CardTitle>
                <CardDescription>
                  Administra los usuarios y asigna roles de administrador
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Rol</TableHead>
                      <TableHead>Fecha de registro</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {usuarios.map((usuario) => (
                      <TableRow key={usuario.id}>
                        <TableCell className="font-medium">{usuario.nombre}</TableCell>
                        <TableCell>{usuario.email}</TableCell>
                        <TableCell>
                          <Badge variant={usuario.rol === 'admin' ? 'default' : 'secondary'}>
                            {usuario.rol === 'admin' ? 'Administrador' : 'Estudiante'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(usuario.created_at).toLocaleDateString('es-MX')}
                        </TableCell>
                        <TableCell>
                          <Select
                            value={usuario.rol}
                            onValueChange={(value) => handleRoleChange(usuario.id, value)}
                            disabled={loading === usuario.id || usuario.id === currentUser.userId}
                          >
                            <SelectTrigger className="w-[140px]">
                              {loading === usuario.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <SelectValue />
                              )}
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="estudiante">Estudiante</SelectItem>
                              <SelectItem value="admin">Administrador</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Escenarios Tab */}
          <TabsContent value="escenarios">
            <div className="grid gap-4">
              {escenarios.map((escenario) => (
                <Card key={escenario.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{escenario.nombre}</CardTitle>
                    <CardDescription>{escenario.descripcion}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Tipo de Cambio (MXN/USD)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={escenario.tipo_cambio}
                          onChange={(e) => {
                            setEscenarios(escenarios.map(es =>
                              es.id === escenario.id
                                ? { ...es, tipo_cambio: parseFloat(e.target.value) || 0 }
                                : es
                            ))
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Tasa Arancelaria (%)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={(escenario.tasa_arancelaria * 100).toFixed(0)}
                          onChange={(e) => {
                            setEscenarios(escenarios.map(es =>
                              es.id === escenario.id
                                ? { ...es, tasa_arancelaria: (parseFloat(e.target.value) || 0) / 100 }
                                : es
                            ))
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Costo Logístico (MXN)</Label>
                        <Input
                          type="number"
                          step="100"
                          value={escenario.costo_logistico}
                          onChange={(e) => {
                            setEscenarios(escenarios.map(es =>
                              es.id === escenario.id
                                ? { ...es, costo_logistico: parseFloat(e.target.value) || 0 }
                                : es
                            ))
                          }}
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          onClick={() => handleEscenarioUpdate(escenario)}
                          disabled={loading === `escenario-${escenario.id}`}
                          className="w-full"
                        >
                          {loading === `escenario-${escenario.id}` ? (
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          ) : (
                            <Save className="h-4 w-4 mr-2" />
                          )}
                          Guardar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Configuración Tab */}
          <TabsContent value="configuracion">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configuración Global
                </CardTitle>
                <CardDescription>
                  Ajusta los parámetros globales del simulador
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Tipo de Cambio Base (MXN/USD)</Label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        step="0.01"
                        value={getConfigValue('tipo_cambio_base')}
                        onChange={(e) => {
                          setConfiguracion(configuracion.map(c =>
                            c.clave === 'tipo_cambio_base' ? { ...c, valor: e.target.value } : c
                          ))
                        }}
                      />
                      <Button
                        size="icon"
                        onClick={() => handleConfigUpdate('tipo_cambio_base', getConfigValue('tipo_cambio_base'))}
                        disabled={loading === 'tipo_cambio_base'}
                      >
                        {loading === 'tipo_cambio_base' ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Volumen Máximo</Label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        value={getConfigValue('volumen_maximo')}
                        onChange={(e) => {
                          setConfiguracion(configuracion.map(c =>
                            c.clave === 'volumen_maximo' ? { ...c, valor: e.target.value } : c
                          ))
                        }}
                      />
                      <Button
                        size="icon"
                        onClick={() => handleConfigUpdate('volumen_maximo', getConfigValue('volumen_maximo'))}
                        disabled={loading === 'volumen_maximo'}
                      >
                        {loading === 'volumen_maximo' ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Precio USD Máximo</Label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        value={getConfigValue('precio_usd_maximo')}
                        onChange={(e) => {
                          setConfiguracion(configuracion.map(c =>
                            c.clave === 'precio_usd_maximo' ? { ...c, valor: e.target.value } : c
                          ))
                        }}
                      />
                      <Button
                        size="icon"
                        onClick={() => handleConfigUpdate('precio_usd_maximo', getConfigValue('precio_usd_maximo'))}
                        disabled={loading === 'precio_usd_maximo'}
                      >
                        {loading === 'precio_usd_maximo' ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
