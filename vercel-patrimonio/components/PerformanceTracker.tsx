'use client'

import { useState } from 'react'
import {
  getTotalStats,
  getStatsByBroker,
  getStatsByCategory,
  getTopGainers,
  getTopLosers,
  getPositionsWithYTD,
  getTotalYTDStats,
  formatHoldingPeriod
} from '@/lib/portfolioTracking'

export default function PerformanceTracker() {
  const [view, setView] = useState<'all' | 'indexa' | 'bankinter' | 'rv' | 'rf'>('all')

  const totalStats = getTotalStats()
  const ytdStats = getTotalYTDStats()
  const indexaStats = getStatsByBroker('Indexa')
  const bankinterStats = getStatsByBroker('Bankinter')
  const rvStats = getStatsByCategory('RV')
  const rfStats = getStatsByCategory('RF')
  const topGainers = getTopGainers(5)
  const topLosers = getTopLosers(5)
  const allPositionsWithYTD = getPositionsWithYTD()

  const formatEUR = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2
    }).format(num)
  }

  const formatPercent = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    const sign = num >= 0 ? '+' : ''
    return `${sign}${num.toFixed(2)}%`
  }

  const getColorClass = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    if (num > 0) return 'text-green-600'
    if (num < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  const filteredPositions = allPositionsWithYTD.filter(p => {
    if (view === 'indexa') return p.broker === 'Indexa'
    if (view === 'bankinter') return p.broker === 'Bankinter'
    if (view === 'rv') return p.categoria === 'RV'
    if (view === 'rf') return p.categoria === 'RF'
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-600">Inversión Total</div>
          <div className="text-2xl font-bold mt-2">{formatEUR(totalStats.totalCost)}</div>
          <div className="text-xs text-gray-500 mt-1">{totalStats.positionsCount} posiciones</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-600">Valor Actual</div>
          <div className="text-2xl font-bold mt-2">{formatEUR(totalStats.totalValue)}</div>
          <div className="text-xs text-gray-500 mt-1">Actualizado hoy</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-600">P&L Total</div>
          <div className={`text-2xl font-bold mt-2 ${getColorClass(totalStats.totalPnL)}`}>
            {formatEUR(totalStats.totalPnL)}
          </div>
          <div className={`text-xs mt-1 ${getColorClass(totalStats.totalPnLPct)}`}>
            {formatPercent(totalStats.totalPnLPct)}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-600">Rentabilidad Total</div>
          <div className={`text-2xl font-bold mt-2 ${getColorClass(totalStats.totalPnLPct)}`}>
            {formatPercent(totalStats.totalPnLPct)}
          </div>
          <div className="text-xs text-gray-500 mt-1">Desde compra (2020)</div>
        </div>

        <div className="bg-blue-50 rounded-lg shadow p-6 border-2 border-blue-200">
          <div className="text-sm font-medium text-blue-700">Rentabilidad YTD</div>
          <div className={`text-2xl font-bold mt-2 ${getColorClass(ytdStats.totalYTDPnLPct)}`}>
            {formatPercent(ytdStats.totalYTDPnLPct)}
          </div>
          <div className={`text-xs mt-1 ${getColorClass(ytdStats.totalYTDPnL)}`}>
            {formatEUR(ytdStats.totalYTDPnL)} ({ytdStats.daysIn2026}d en 2026)
          </div>
        </div>
      </div>

      {/* Stats by Broker */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">📊 Indexa Capital</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Inversión:</span>
              <span className="font-medium">{formatEUR(indexaStats.totalCost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Valor actual:</span>
              <span className="font-medium">{formatEUR(indexaStats.totalValue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">P&L:</span>
              <span className={`font-bold ${getColorClass(indexaStats.totalPnL)}`}>
                {formatEUR(indexaStats.totalPnL)} ({formatPercent(indexaStats.totalPnLPct)})
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-2">{indexaStats.positionsCount} fondos</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">💼 Bankinter</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Inversión:</span>
              <span className="font-medium">{formatEUR(bankinterStats.totalCost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Valor actual:</span>
              <span className="font-medium">{formatEUR(bankinterStats.totalValue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">P&L:</span>
              <span className={`font-bold ${getColorClass(bankinterStats.totalPnL)}`}>
                {formatEUR(bankinterStats.totalPnL)} ({formatPercent(bankinterStats.totalPnLPct)})
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-2">{bankinterStats.positionsCount} ETFs (compras 05/01)</div>
          </div>
        </div>
      </div>

      {/* Stats by Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">🔵 Renta Variable</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Inversión:</span>
              <span className="font-medium">{formatEUR(rvStats.totalCost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Valor actual:</span>
              <span className="font-medium">{formatEUR(rvStats.totalValue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">P&L:</span>
              <span className={`font-bold ${getColorClass(rvStats.totalPnL)}`}>
                {formatEUR(rvStats.totalPnL)} ({formatPercent(rvStats.totalPnLPct)})
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-2">{rvStats.positionsCount} posiciones</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">🟢 Renta Fija</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Inversión:</span>
              <span className="font-medium">{formatEUR(rfStats.totalCost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Valor actual:</span>
              <span className="font-medium">{formatEUR(rfStats.totalValue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">P&L:</span>
              <span className={`font-bold ${getColorClass(rfStats.totalPnL)}`}>
                {formatEUR(rfStats.totalPnL)} ({formatPercent(rfStats.totalPnLPct)})
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-2">{rfStats.positionsCount} posiciones</div>
          </div>
        </div>
      </div>

      {/* Top Gainers & Losers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">🚀 Top Ganadores</h3>
          <div className="space-y-3">
            {topGainers.map((position) => (
              <div key={position.id} className="border-b pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="text-sm font-medium truncate">{position.ticker}</div>
                    <div className="text-xs text-gray-500">{position.broker}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-bold ${getColorClass(position.pnlPct)}`}>
                      {formatPercent(position.pnlPct)}
                    </div>
                    <div className={`text-xs ${getColorClass(position.pnl)}`}>
                      {formatEUR(position.pnl)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">📉 Top Perdedores</h3>
          <div className="space-y-3">
            {topLosers.slice().reverse().map((position) => (
              <div key={position.id} className="border-b pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="text-sm font-medium truncate">{position.ticker}</div>
                    <div className="text-xs text-gray-500">{position.broker}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-bold ${getColorClass(position.pnlPct)}`}>
                      {formatPercent(position.pnlPct)}
                    </div>
                    <div className={`text-xs ${getColorClass(position.pnl)}`}>
                      {formatEUR(position.pnl)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-4 px-6" aria-label="Tabs">
            {[
              { id: 'all', name: 'Todas' },
              { id: 'indexa', name: 'Indexa' },
              { id: 'bankinter', name: 'Bankinter' },
              { id: 'rv', name: 'Renta Variable' },
              { id: 'rf', name: 'Renta Fija' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setView(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  view === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Positions Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticker</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Broker</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Coste</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Valor</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">P&L €</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-blue-600 uppercase bg-blue-50">YTD %</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Desde Compra</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPositions.map((position) => (
                <tr key={position.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                    {position.ticker}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 max-w-[200px] truncate" title={position.nombre}>
                    {position.nombre}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                    {position.broker}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900">
                    {formatEUR(position.totalCost)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right font-medium text-gray-900">
                    {formatEUR(position.currentValue)}
                  </td>
                  <td className={`px-4 py-3 whitespace-nowrap text-sm text-right font-bold ${getColorClass(position.pnl)}`}>
                    {formatEUR(position.pnl)}
                  </td>
                  <td className={`px-4 py-3 whitespace-nowrap text-sm text-right font-bold bg-blue-50 ${getColorClass(position.ytdPnlPct || 0)}`}>
                    {formatPercent(position.ytdPnlPct || 0)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-right">
                    <div className={`font-bold ${getColorClass(position.pnlPct)}`}>
                      {formatPercent(position.pnlPct)}
                    </div>
                    <div className="text-xs text-gray-400">
                      {formatHoldingPeriod(position.holdingPeriodDays || 0)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-xs text-gray-500 text-center">
        Datos actualizados: 07 de Enero 2026 |
        {totalStats.positionsCount} posiciones tracked |
        Inversión total: {formatEUR(totalStats.totalCost)}
      </div>
    </div>
  )
}
