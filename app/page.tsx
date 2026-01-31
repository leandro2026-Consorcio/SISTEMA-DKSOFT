"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            SISTEMA-DKSOFT
          </h1>
          <p className="text-lg text-muted-foreground">
            Sistema de Gestão Integrado Pronto para Personalizar
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              <Badge className="w-fit mt-2">Em Configuração</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Pronto</div>
              <p className="text-xs text-muted-foreground mt-1">
                Estrutura base implementada
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Stack Tecnológico</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm">
                <div>Next.js 16</div>
                <div>React 19</div>
                <div>Tailwind CSS</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Componentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm">
                <div>shadcn/ui</div>
                <div>Radix UI</div>
                <div>Recharts</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Próximos Passos</CardTitle>
            <CardDescription>
              Personalize o sistema conforme suas necessidades
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold">1. Defina suas Funcionalidades</h3>
                <p className="text-sm text-muted-foreground">
                  Crie as páginas e componentes específicos do seu negócio
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">2. Configure o Banco de Dados</h3>
                <p className="text-sm text-muted-foreground">
                  Integre com Supabase, Neon ou outro provedor de sua escolha
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">3. Autenticação</h3>
                <p className="text-sm text-muted-foreground">
                  Implemente autenticação de usuários com segurança
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">4. Deploy</h3>
                <p className="text-sm text-muted-foreground">
                  Publique seu aplicativo na Vercel ou sua plataforma preferida
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="flex gap-3">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Começar a Personalizar
          </Button>
          <Button size="lg" variant="outline">
            Documentação
          </Button>
        </div>
      </div>
    </main>
  )
}
