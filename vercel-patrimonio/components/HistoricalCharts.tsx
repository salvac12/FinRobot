'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Calendar, TrendingUp, BarChart3 } from 'lucide-react'

interface HistoricalData {
  date: string
  value: number
  pnl: number
  pnlPct: number
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']

export default function HistoricalCharts() {
  const [data, setData] = useState<HistoricalData[]>([])
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | '1y' | 'all'>('30d')

  useEffect(() => {
    fetchHistoricalData()
  }, [timeframe])

  async function fetchHistoricalData() {
    try {
      setLoading(true)
      const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : timeframe === '90d' ? 90 : timeframe === '1y' ? 365 : 0

      const url = days > 0 ? `/api/snapshot?days=${days}` : `/api/snapshot?days=365`
      const response = await fetch(url)

      if (!response.ok) throw new Error('Failed to fetch data')

      const result = await response.json()
      const snapshots = result.snapshots || []

      const formatted: HistoricalData[] = snapshots.map((s: any) => ({
        date: new Date(s.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }),
        value: s.totalValue,
        pnl: s.totalPnL,
        pnlPct: s.totalPnLPct
      }))

      setData(formatted)
    } catch (error) {
      console.error('Error fetching historical data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Calcular cambios diarios
  const dailyChanges = data.map((d, i) => {
    if (i === 0) return { ...d, dailyChange: 0, dailyChangePct: 0 }
    const prevData = data[i - 1]
    if (!prevData) return { ...d, dailyChange: 0, dailyChangePct: 0 }
    const prevValue = prevData.value
    const change = d.value - prevValue
    const changePct = (change / prevValue) * 100
    return { ...d, dailyChange: change, dailyChangePct: changePct }
  })

  // Estadísticas del período
  const stats = {
    inicio: data[0]?.value || 0,
    fin: data[data.length - 1]?.value || 0,
    cambio: (data[data.length - 1]?.value || 0) - (data[0]?.value || 0),
    cambioPct: data[0]?.value ? (((data[data.length - 1]?.value || 0) - data[0].value) / data[0].value) * 100 : 0,
    max: Math.max(...data.map(d => d.value)),
    min: Math.min(...data.map(d => d.value)),
    promedio: data.reduce((sum, d) => sum + d.value, 0) / (data.length || 1)
  }

  const formatEUR = (value: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    }).format(value)
  }

  const formatPercent = (value: number) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
  }

  const getColorClass = (value: number) => {
    if (value > 0) return 'text-green-600'
    if (value < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  if (loading && data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando datos históricos...</p>
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="font-semibold text-yellow-900 mb-2">ℹ️ Sin Datos Históricos</h3>
        <p className="text-yellow-800 mb-4">
          Aún no hay snapshots guardados. Guarda tu primer snapshot para empezar a ver gráficos históricos.
        </p>
        <p className="text-sm text-yellow-700">
          El sistema automático guardará snapshots cada día a las 22:00 UTC.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Selector de Timeframe */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Evolución Histórica</h2>
        <div className="flex gap-2">
          {[
            { id: '7d', label: '7D' },
            { id: '30d', label: '30D' },
            { id: '90d', label: '90D' },
            { id: '1y', label: '1A' },
            { id: 'all', label: 'Todo' }
          ].map((tf) => (
            <button
              key={tf.id}
              onClick={() => setTimeframe(tf.id as any)}
              className={`px-4 py-2 rounded-lg font-medium text-sm ${
                timeframe === tf.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Estadísticas del Período */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Inicio Período</div>
          <div className="text-xl font-bold mt-1">{formatEUR(stats.inicio)}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Fin Período</div>
          <div className="text-xl font-bold mt-1">{formatEUR(stats.fin)}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Cambio</div>
          <div className={`text-xl font-bold mt-1 ${getColorClass(stats.cambio)}`}>
            {formatEUR(stats.cambio)}
          </div>
          <div className={`text-sm ${getColorClass(stats.cambioPct)}`}>
            {formatPercent(stats.cambioPct)}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Promedio</div>
          <div className="text-xl font-bold mt-1">{formatEUR(stats.promedio)}</div>
          <div className="text-xs text-gray-500 mt-1">
            Max: {formatEUR(stats.max)}
          </div>
        </div>
      </div>

      {/* Gráfico de Evolución */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold">Valor del Portfolio</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              formatter={(value: any) => [formatEUR(value), 'Valor']}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
              name="Valor Portfolio"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico de P&L Diario */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-green-600" />
          <h3 className="text-lg font-semibold">Variación Diaria</h3>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={dailyChanges}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#6b7280"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `${value.toFixed(1)}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              formatter={(value: any) => [formatPercent(value), 'Cambio']}
            />
            <Bar
              dataKey="dailyChangePct"
              fill="#10b981"
              name="Cambio %"
              radius={[4, 4, 0, 0]}
            >
              {dailyChanges.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.dailyChangePct >= 0 ? '#10b981' : '#ef4444'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tabla de Datos */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold">Datos Detallados</h3>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Valor</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">P&L Total</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">P&L %</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Cambio Diario</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Cambio %</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dailyChanges.slice().reverse().map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {row.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900">
                    {formatEUR(row.value)}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-medium ${getColorClass(row.pnl)}`}>
                    {formatEUR(row.pnl)}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-bold ${getColorClass(row.pnlPct)}`}>
                    {formatPercent(row.pnlPct)}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-medium ${getColorClass(row.dailyChange)}`}>
                    {formatEUR(row.dailyChange)}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-bold ${getColorClass(row.dailyChangePct)}`}>
                    {formatPercent(row.dailyChangePct)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
