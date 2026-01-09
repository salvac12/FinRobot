'use client'

import { useState, useEffect } from 'react'
import { ALL_TRACKED_POSITIONS, TrackedPosition } from './portfolioTracking'

export type LivePosition = TrackedPosition & {
  livePrice?: number
  liveValue?: number
  livePnL?: number
  livePnLPct?: number
  priceChange?: number
  priceChangePct?: number
}

export function useLivePrices() {
  const [positions, setPositions] = useState<LivePosition[]>(ALL_TRACKED_POSITIONS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  const fetchLivePrices = async () => {
    try {
      setLoading(true)
      setError(null)

      // Obtener todos los tickers únicos
      const tickers = Array.from(new Set(ALL_TRACKED_POSITIONS.map(p => p.ticker)))
      const tickersParam = tickers.join(',')

      // Llamar a la API de precios
      const response = await fetch(`/api/prices?tickers=${tickersParam}`)

      if (!response.ok) {
        throw new Error('Error fetching prices')
      }

      const data = await response.json()
      const prices = data.prices || {}

      // Actualizar posiciones con precios en vivo
      const updatedPositions = ALL_TRACKED_POSITIONS.map(position => {
        const priceData = prices[position.ticker]

        if (priceData && priceData.price) {
          const livePrice = priceData.price
          const liveValue = position.shares * livePrice
          const livePnL = liveValue - position.totalCost
          const livePnLPct = (livePnL / position.totalCost) * 100
          const priceChange = livePrice - position.avgCost
          const priceChangePct = (priceChange / position.avgCost) * 100

          return {
            ...position,
            livePrice,
            liveValue,
            livePnL,
            livePnLPct,
            priceChange,
            priceChangePct
          }
        }

        // Si no hay datos de precio, usar los valores actuales del tracker
        return {
          ...position,
          livePrice: position.currentPrice,
          liveValue: position.currentValue,
          livePnL: position.pnl,
          livePnLPct: position.pnlPct,
          priceChange: 0,
          priceChangePct: 0
        }
      })

      setPositions(updatedPositions)
      setLastUpdate(new Date())
    } catch (err: any) {
      console.error('Error fetching live prices:', err)
      setError(err.message)
      // En caso de error, usar precios hardcodeados
      setPositions(ALL_TRACKED_POSITIONS.map(p => ({
        ...p,
        livePrice: p.currentPrice,
        liveValue: p.currentValue,
        livePnL: p.pnl,
        livePnLPct: p.pnlPct,
        priceChange: 0,
        priceChangePct: 0
      })))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLivePrices()
  }, [])

  return {
    positions,
    loading,
    error,
    lastUpdate,
    refetch: fetchLivePrices
  }
}

// Calcular estadísticas totales con precios en vivo
export function calculateLiveStats(positions: LivePosition[]) {
  const totalCost = positions.reduce((sum, p) => sum + p.totalCost, 0)
  const totalValue = positions.reduce((sum, p) => sum + (p.liveValue || p.currentValue), 0)
  const totalPnL = positions.reduce((sum, p) => sum + (p.livePnL || p.pnl), 0)
  const totalPnLPct = (totalPnL / totalCost) * 100

  return {
    totalCost: totalCost.toFixed(2),
    totalValue: totalValue.toFixed(2),
    totalPnL: totalPnL.toFixed(2),
    totalPnLPct: totalPnLPct.toFixed(2),
    positionsCount: positions.length
  }
}

// Estadísticas por broker con precios en vivo
export function calculateLiveStatsByBroker(positions: LivePosition[], broker: 'Indexa' | 'Bankinter') {
  const filtered = positions.filter(p => p.broker === broker)
  const totalCost = filtered.reduce((sum, p) => sum + p.totalCost, 0)
  const totalValue = filtered.reduce((sum, p) => sum + (p.liveValue || p.currentValue), 0)
  const totalPnL = filtered.reduce((sum, p) => sum + (p.livePnL || p.pnl), 0)
  const totalPnLPct = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0

  return {
    broker,
    totalCost: totalCost.toFixed(2),
    totalValue: totalValue.toFixed(2),
    totalPnL: totalPnL.toFixed(2),
    totalPnLPct: totalPnLPct.toFixed(2),
    positionsCount: filtered.length
  }
}

// Estadísticas por categoría con precios en vivo
export function calculateLiveStatsByCategory(positions: LivePosition[], categoria: 'RV' | 'RF') {
  const filtered = positions.filter(p => p.categoria === categoria)
  const totalCost = filtered.reduce((sum, p) => sum + p.totalCost, 0)
  const totalValue = filtered.reduce((sum, p) => sum + (p.liveValue || p.currentValue), 0)
  const totalPnL = filtered.reduce((sum, p) => sum + (p.livePnL || p.pnl), 0)
  const totalPnLPct = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0

  return {
    categoria,
    totalCost: totalCost.toFixed(2),
    totalValue: totalValue.toFixed(2),
    totalPnL: totalPnL.toFixed(2),
    totalPnLPct: totalPnLPct.toFixed(2),
    positionsCount: filtered.length
  }
}
