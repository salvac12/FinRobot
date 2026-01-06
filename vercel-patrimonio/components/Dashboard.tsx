'use client'

import { TrendingUp, TrendingDown, Wallet, PieChart } from 'lucide-react'

export default function Dashboard() {
  // Datos de ejemplo - en producción vendrían de tu API
  const portfolioData = {
    total: 910216,
    pnl: 45320,
    pnlPct: 5.2,
    posiciones: 12,
    necesitaRebalanceo: true
  }

  const distribucion = [
    { categoria: 'Renta Variable', actual: 65, objetivo: 70, valor: 591640 },
    { categoria: 'Renta Fija', actual: 35, objetivo: 30, valor: 318576 },
  ]

  return (
    <div className="space-y-6">
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Valor Total"
          value={`€${portfolioData.total.toLocaleString()}`}
          change={`+${portfolioData.pnlPct}%`}
          positive={portfolioData.pnl > 0}
          icon={<Wallet className="w-6 h-6" />}
        />

        <MetricCard
          title="P&L"
          value={`€${portfolioData.pnl.toLocaleString()}`}
          change="Ganancia"
          positive={true}
          icon={<TrendingUp className="w-6 h-6" />}
        />

        <MetricCard
          title="Posiciones"
          value={portfolioData.posiciones.toString()}
          icon={<PieChart className="w-6 h-6" />}
        />

        <MetricCard
          title="Rebalanceo"
          value={portfolioData.necesitaRebalanceo ? "Necesario" : "OK"}
          change={portfolioData.necesitaRebalanceo ? "⚠️" : "✅"}
          icon={<TrendingDown className="w-6 h-6" />}
        />
      </div>

      {/* Distribución */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Distribución Actual vs Objetivo</h2>
        <div className="space-y-4">
          {distribucion.map((item) => (
            <div key={item.categoria}>
              <div className="flex justify-between mb-2">
                <span className="font-medium">{item.categoria}</span>
                <span className="text-sm text-slate-600">
                  Actual: {item.actual}% | Objetivo: {item.objetivo}% | €{item.valor.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    item.actual > item.objetivo ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${item.actual}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alertas */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="font-semibold text-yellow-900 mb-2">⚠️ Acción Requerida</h3>
        <p className="text-yellow-800 text-sm">
          Tu cartera necesita rebalanceo. Renta Variable está 5% por debajo del objetivo.
          Usa el chat de FinRobot para obtener recomendaciones personalizadas.
        </p>
      </div>
    </div>
  )
}

function MetricCard({
  title,
  value,
  change,
  positive,
  icon
}: {
  title: string
  value: string
  change?: string
  positive?: boolean
  icon: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-600">{title}</span>
        <div className="text-slate-400">{icon}</div>
      </div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      {change && (
        <div className={`text-sm font-medium mt-1 ${
          positive === true ? 'text-green-600' :
          positive === false ? 'text-red-600' :
          'text-slate-600'
        }`}>
          {change}
        </div>
      )}
    </div>
  )
}
