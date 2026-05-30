'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Search, 
  BookOpen, 
  Globe, 
  DollarSign, 
  Ship, 
  Scale,
  ArrowLeft
} from 'lucide-react'
import { GLOSSARY } from '@/lib/constants'

const CATEGORY_INFO = {
  comercio: { label: 'Comercio', icon: Globe, color: 'text-emerald-500' },
  finanzas: { label: 'Finanzas', icon: DollarSign, color: 'text-blue-500' },
  logistica: { label: 'Logística', icon: Ship, color: 'text-purple-500' },
  legal: { label: 'Legal', icon: Scale, color: 'text-amber-500' },
}

export function GlossaryContent() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('all')

  const filteredTerms = GLOSSARY.filter(term => {
    const matchesSearch = term.termino.toLowerCase().includes(search.toLowerCase()) ||
                          term.definicion.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'all' || term.categoria === category
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Globe className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-foreground">Simulador de Negocios</h1>
                <p className="text-xs text-muted-foreground">Internacionales</p>
              </div>
            </Link>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Page Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-xl mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Glosario de Comercio Internacional
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Aprende los términos más importantes del comercio internacional, exportación y finanzas
            </p>
          </div>

          {/* Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Buscar términos..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-12 text-lg h-12"
                />
              </div>
            </CardContent>
          </Card>

          {/* Category Tabs */}
          <Tabs value={category} onValueChange={setCategory}>
            <TabsList className="w-full justify-start flex-wrap h-auto gap-2 bg-transparent p-0">
              <TabsTrigger 
                value="all"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Todos ({GLOSSARY.length})
              </TabsTrigger>
              {Object.entries(CATEGORY_INFO).map(([key, info]) => {
                const count = GLOSSARY.filter(t => t.categoria === key).length
                const Icon = info.icon
                return (
                  <TabsTrigger 
                    key={key}
                    value={key}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {info.label} ({count})
                  </TabsTrigger>
                )
              })}
            </TabsList>

            <TabsContent value={category} className="mt-6">
              {filteredTerms.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="font-medium mb-2">No se encontraron términos</h3>
                    <p className="text-sm text-muted-foreground">
                      Intenta con otra búsqueda o categoría
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredTerms.map((term, index) => {
                    const categoryInfo = CATEGORY_INFO[term.categoria]
                    const Icon = categoryInfo.icon
                    return (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-xl">{term.termino}</CardTitle>
                              <div className={`inline-flex items-center gap-1 text-xs mt-2 ${categoryInfo.color}`}>
                                <Icon className="h-3 w-3" />
                                {categoryInfo.label}
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-muted-foreground">{term.definicion}</p>
                          {term.ejemplo && (
                            <div className="p-4 bg-muted/50 rounded-lg border-l-4 border-primary">
                              <p className="text-sm font-medium mb-1">Ejemplo:</p>
                              <p className="text-sm text-muted-foreground">{term.ejemplo}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Back to simulator */}
          <div className="text-center pt-8 border-t">
            <p className="text-muted-foreground mb-4">
              ¿Listo para poner en práctica lo aprendido?
            </p>
            <Button size="lg" asChild>
              <Link href="/auth/registro">
                Comenzar a Simular
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
