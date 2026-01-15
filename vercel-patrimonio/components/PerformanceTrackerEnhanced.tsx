'use client'

import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Calendar, RefreshCw, BarChart2, Clock, Wifi, WifiOff, Zap } from 'lucide-react'
import { useLivePrices, calculateLiveStats, calculateLiveStatsByBroker, calculateLiveStatsByCategory } from '@/lib/useLivePrices'
import { usePerformanceMetrics, useSaveSnapshot } from '@/lib/usePerformanceMetrics'
import HistoricalCharts from './HistoricalCharts'

// Auto-refresh cada 5 minutos (300000 ms)
const AUTO_REFRESH_INTERVAL = 300000

export default function PerformanceTrackerEnhanced() {
  const [view, setView] = useState<'all' | 'indexa' | 'bankinter' | 'rv' | 'rf'>('all')
  const [showHistorical, setShowHistorical] = useState(false)

  // Obtener precios en vivo con auto-refresh
  const {
    positions,
    loading: pricesLoading,
    error: pricesError,
    lastUpdate,
    serverStatus,
    eurUsdRate,
    refetch: refetchPrices
  } = useLivePrices(AUTO_REFRESH_INTERVAL)

  // Obtener métricas históricas
  const { metrics, loading: metricsLoading, error: metricsError, refetch: refetchMetrics } = usePerformanceMetrics()
  const { saveSnapshot, saving } = useSaveSnapshot()

  // Calcular estadísticas con precios en vivo
  const totalStats = calculateLiveStats(positions)
  const indexaStats = calculateLiveStatsByBroker(positions, 'Indexa')
  const bankinterStats = calculateLiveStatsByBroker(positions, 'Bankinter')
  const rvStats = calculateLiveStatsByCategory(positions, 'RV')
  const rfStats = calculateLiveStatsByCategory(positions, 'RF')

  // Top gainers y losers con precios en vivo
  const topGainers = [...positions]
    .sort((a, b) => (b.livePnLPct || b.pnlPct) - (a.livePnLPct || a.pnlPct))
    .slice(0, 5)
  const topLosers = [...positions]
    .sort((a, b) => (a.livePnLPct || a.pnlPct) - (b.livePnLPct || b.pnlPct))
    .slice(0, 5)

  const loading = pricesLoading || metricsLoading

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

  const getBgColorClass = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value
    if (num > 0) return 'bg-green-50 border-green-200'
    if (num < 0) return 'bg-red-50 border-red-200'
    return 'bg-gray-50 border-gray-200'
  }

  const filteredPositions = positions.filter(p => {
    if (view === 'indexa') return p.broker === 'Indexa'
    if (view === 'bankinter') return p.broker === 'Bankinter'
    if (view === 'rv') return p.categoria === 'RV'
    if (view === 'rf') return p.categoria === 'RF'
    return true
  })

  const handleRefreshPrices = async () => {
    await refetchPrices()
  }

  const handleSaveSnapshot = async () => {
    try {
      const snapshot = {
        timestamp: new Date().toISOString(),
        date: new Date().toISOString().split('T')[0] as string,
        totalValue: parseFloat(totalStats.totalValue),
        totalCost: parseFloat(totalStats.totalCost),
        totalPnL: parseFloat(totalStats.totalPnL),
        totalPnLPct: parseFloat(totalStats.totalPnLPct),
        rvValue: parseFloat(rvStats.totalValue),
        rvCost: parseFloat(rvStats.totalCost),
        rvPnL: parseFloat(rvStats.totalPnL),
        rvPnLPct: parseFloat(rvStats.totalPnLPct),
        rfValue: parseFloat(rfStats.totalValue),
        rfCost: parseFloat(rfStats.totalCost),
        rfPnL: parseFloat(rfStats.totalPnL),
        rfPnLPct: parseFloat(rfStats.totalPnLPct),
        indexaValue: parseFloat(indexaStats.totalValue),
        indexaPnL: parseFloat(indexaStats.totalPnL),
        bankinterValue: parseFloat(bankinterStats.totalValue),
        bankinterPnL: parseFloat(bankinterStats.totalPnL),
        andbankValue: 0,
        andbankPnL: 0,
        oroValue: 0,
        oroPnL: 0,
        criptoValue: 0,
        criptoPnL: 0,
        liquidezValue: 0,
        positions: positions.map(p => ({
          id: p.id,
          ticker: p.ticker,
          currentPrice: p.livePrice || p.currentPrice,
          currentValue: p.liveValue || p.currentValue,
          shares: p.shares
        }))
      }

      await saveSnapshot(snapshot)
      await refetchMetrics()
      alert('✅ Snapshot guardado correctamente')
    } catch (err) {
      alert('❌ Error guardando snapshot')
    }
  }

  return (
    <div className="space-y-6">
      {/* 3 Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total desde Compra */}
        <div className={`rounded-lg shadow p-6 border-2 ${getBgColorClass(metrics?.totalReturnPct || 0)}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">📊 Rentabilidad Total</div>
            <div className={`text-xs font-semibold ${getColorClass(metrics?.totalReturnPct || 0)}`}>
              Desde compra
            </div>
          </div>
          <div className={`text-3xl font-bold ${getColorClass(metrics?.totalReturnPct || 0)}`}>
            {formatPercent(metrics?.totalReturnPct || totalStats.totalPnLPct)}
          </div>
          <div className={`text-lg font-semibold mt-1 ${getColorClass(metrics?.totalReturn || 0)}`}>
            {formatEUR(metrics?.totalReturn || totalStats.totalPnL)}
          </div>
          <div className="text-xs text-gray-500 mt-2">
            Inversión: {formatEUR(totalStats.totalCost)} → {formatEUR(totalStats.totalValue)}
          </div>
        </div>

        {/* Year to Date */}
        <div className={`rounded-lg shadow p-6 border-2 ${getBgColorClass(metrics?.ytdReturnPct || 0)}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">
              <Calendar className="w-4 h-4 inline mr-1" />
              YTD 2026
            </div>
            <div className={`text-xs font-semibold ${getColorClass(metrics?.ytdReturnPct || 0)}`}>
              Desde 01/01
            </div>
          </div>
          <div className={`text-3xl font-bold ${getColorClass(metrics?.ytdReturnPct || 0)}`}>
            {loading ? '...' : formatPercent(metrics?.ytdReturnPct || 0)}
          </div>
          <div className={`text-lg font-semibold mt-1 ${getColorClass(metrics?.ytdReturn || 0)}`}>
            {loading ? '...' : formatEUR(metrics?.ytdReturn || 0)}
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {loading ? 'Cargando...' : `Inicio año: ${formatEUR(metrics?.ytdStartValue || totalStats.totalValue)}`}
          </div>
        </div>

        {/* Hoy */}
        <div className={`rounded-lg shadow p-6 border-2 ${getBgColorClass(metrics?.dailyReturnPct || 0)}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">
              {(metrics?.dailyReturn || 0) >= 0 ? (
                <TrendingUp className="w-4 h-4 inline mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 inline mr-1" />
              )}
              Hoy
            </div>
            <div className={`text-xs font-semibold ${getColorClass(metrics?.dailyReturnPct || 0)}`}>
              vs ayer
            </div>
          </div>
          <div className={`text-3xl font-bold ${getColorClass(metrics?.dailyReturnPct || 0)}`}>
            {loading ? '...' : formatPercent(metrics?.dailyReturnPct || 0)}
          </div>
          <div className={`text-lg font-semibold mt-1 ${getColorClass(metrics?.dailyReturn || 0)}`}>
            {loading ? '...' : formatEUR(metrics?.dailyReturn || 0)}
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {loading ? 'Cargando...' : `Ayer: ${formatEUR(metrics?.yesterdayValue || totalStats.totalValue)}`}
          </div>
        </div>
      </div>

      {/* Estado del servidor y botones de acción */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-wrap justify-between items-center gap-4">
          {/* Estado del servidor OpenBB */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {serverStatus === 'connected' ? (
                <>
                  <Zap className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-green-700">OpenBB Conectado</span>
                </>
              ) : serverStatus === 'checking' ? (
                <>
                  <RefreshCw className="w-5 h-5 text-yellow-500 animate-spin" />
                  <span className="text-sm font-medium text-yellow-700">Conectando...</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-medium text-orange-700">Modo Offline</span>
                </>
              )}
            </div>

            <div className="h-6 w-px bg-gray-300" />

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              {lastUpdate ? (
                <span>
                  Actualizado: {lastUpdate.toLocaleTimeString('es-ES')}
                </span>
              ) : (
                <span>Cargando...</span>
              )}
            </div>

            {totalStats.liveCount > 0 && (
              <>
                <div className="h-6 w-px bg-gray-300" />
                <div className="flex items-center gap-1 text-sm">
                  <Wifi className="w-4 h-4 text-green-500" />
                  <span className="text-green-700 font-medium">
                    {totalStats.liveCount}/{totalStats.positionsCount} en vivo
                  </span>
                </div>
              </>
            )}

            {eurUsdRate && (
              <>
                <div className="h-6 w-px bg-gray-300" />
                <span className="text-xs text-gray-500">
                  EUR/USD: {(1/eurUsdRate).toFixed(4)}
                </span>
              </>
            )}
          </div>

          {/* Botones de acción */}
          <div className="flex gap-2">
            <button
              onClick={handleRefreshPrices}
              disabled={pricesLoading}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${pricesLoading ? 'animate-spin' : ''}`} />
              {pricesLoading ? 'Actualizando...' : 'Actualizar'}
            </button>
            <button
              onClick={handleSaveSnapshot}
              disabled={saving || pricesLoading}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <Calendar className={`w-4 h-4 ${saving ? 'animate-spin' : ''}`} />
              {saving ? 'Guardando...' : 'Guardar Snapshot'}
            </button>
          </div>
        </div>

        {/* Error message */}
        {pricesError && (
          <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
            ⚠️ {pricesError}
          </div>
        )}

        {/* Instrucciones si está offline */}
        {serverStatus === 'disconnected' && (
          <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm">
            <p className="text-yellow-800 font-medium mb-1">Servidor de precios no disponible</p>
            <p className="text-yellow-700 text-xs">
              Para precios en vivo, inicia el servidor: <code className="bg-yellow-100 px-1 rounded">cd mi_patrimonio && python price_server.py</code>
            </p>
          </div>
        )}
      </div>

      {/* Mejor y Peor Día */}
      {metrics?.bestDay && metrics?.worstDay && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-green-50 border-2 border-green-200 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2 text-green-900">🏆 Mejor Día</h3>
            <div className="text-sm text-gray-600 mb-1">{metrics.bestDay.date}</div>
            <div className="text-2xl font-bold text-green-600">
              {formatPercent(metrics.bestDay.returnPct)}
            </div>
            <div className="text-lg font-semibold text-green-600">
              {formatEUR(metrics.bestDay.return)}
            </div>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2 text-red-900">📉 Peor Día</h3>
            <div className="text-sm text-gray-600 mb-1">{metrics.worstDay.date}</div>
            <div className="text-2xl font-bold text-red-600">
              {formatPercent(metrics.worstDay.returnPct)}
            </div>
            <div className="text-lg font-semibold text-red-600">
              {formatEUR(metrics.worstDay.return)}
            </div>
          </div>
        </div>
      )}

      {/* Stats Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-600 mb-4">Resumen Portfolio</div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Inversión Total:</span>
              <span className="font-bold">{formatEUR(totalStats.totalCost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Valor Actual:</span>
              <span className="font-bold">{formatEUR(totalStats.totalValue)}</span>
            </div>
            <div className="flex justify-between border-t pt-2">
              <span className="text-gray-600">Posiciones:</span>
              <span className="font-medium">{totalStats.positionsCount}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-600 mb-4">Por Broker</div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Indexa Capital:</span>
              <span className={`font-bold ${getColorClass(indexaStats.totalPnLPct)}`}>
                {formatPercent(indexaStats.totalPnLPct)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bankinter:</span>
              <span className={`font-bold ${getColorClass(bankinterStats.totalPnLPct)}`}>
                {formatPercent(bankinterStats.totalPnLPct)}
              </span>
            </div>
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
            {topGainers.map((position) => {
              const pnl = position.livePnL !== undefined ? position.livePnL : position.pnl
              const pnlPct = position.livePnLPct !== undefined ? position.livePnLPct : position.pnlPct
              return (
                <div key={position.id} className="border-b pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="text-sm font-medium truncate">{position.ticker}</div>
                      <div className="text-xs text-gray-500">{position.broker}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold ${getColorClass(pnlPct)}`}>
                        {formatPercent(pnlPct)}
                      </div>
                      <div className={`text-xs ${getColorClass(pnl)}`}>
                        {formatEUR(pnl)}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">📉 Top Perdedores</h3>
          <div className="space-y-3">
            {topLosers.slice().reverse().map((position) => {
              const pnl = position.livePnL !== undefined ? position.livePnL : position.pnl
              const pnlPct = position.livePnLPct !== undefined ? position.livePnLPct : position.pnlPct
              return (
                <div key={position.id} className="border-b pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="text-sm font-medium truncate">{position.ticker}</div>
                      <div className="text-xs text-gray-500">{position.broker}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold ${getColorClass(pnlPct)}`}>
                        {formatPercent(pnlPct)}
                      </div>
                      <div className={`text-xs ${getColorClass(pnl)}`}>
                        {formatEUR(pnl)}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticker</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Broker</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Participaciones</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Precio Compra</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Precio Actual</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Coste Total</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Valor Actual</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">P&L €</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">P&L %</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPositions.map((position) => {
                const currentPrice = position.livePrice || position.currentPrice
                const currentValue = position.liveValue || position.currentValue
                const pnl = position.livePnL !== undefined ? position.livePnL : position.pnl
                const pnlPct = position.livePnLPct !== undefined ? position.livePnLPct : position.pnlPct
                const priceChange = position.priceChangePct || 0

                return (
                  <tr key={position.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {position.ticker}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                      {position.nombre}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {position.broker}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                      {position.shares.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-500">
                      {formatEUR(position.avgCost)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                      <div className="font-medium text-gray-900">
                        {formatEUR(currentPrice)}
                      </div>
                      {priceChange !== 0 && (
                        <div className={`text-xs ${getColorClass(priceChange)}`}>
                          {formatPercent(priceChange)}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                      {formatEUR(position.totalCost)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900">
                      {formatEUR(currentValue)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-bold ${getColorClass(pnl)}`}>
                      {formatEUR(pnl)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-bold ${getColorClass(pnlPct)}`}>
                      {formatPercent(pnlPct)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toggle Gráficos Históricos */}
      <div className="flex justify-center">
        <button
          onClick={() => setShowHistorical(!showHistorical)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 shadow-lg transition-all"
        >
          <BarChart2 className="w-5 h-5" />
          {showHistorical ? 'Ocultar' : 'Ver'} Análisis Histórico
        </button>
      </div>

      {/* Gráficos Históricos */}
      {showHistorical && (
        <div className="border-t-4 border-blue-600 pt-6">
          <HistoricalCharts />
        </div>
      )}

      {/* Footer Note */}
      <div className="text-xs text-gray-500 text-center">
        Datos actualizados: {new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })} |
        {totalStats.positionsCount} posiciones tracked |
        Inversión total: {formatEUR(totalStats.totalCost)}
      </div>
    </div>
  )
}
