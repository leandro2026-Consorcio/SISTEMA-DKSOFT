"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Análises</h1>
        <p className="text-muted-foreground mt-2">
          Visualize métricas e tendências do seu sistema
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Gráficos e Relatórios</CardTitle>
          <CardDescription>
            Área de análises será implementada aqui
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-accent rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Espaço para gráficos e visualizações</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
