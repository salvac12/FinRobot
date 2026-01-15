'use client'

import { useState, useEffect } from 'react'
import { PerformanceMetrics, PortfolioSnapshot } from './portfolioSnapshot'
import {
  getTotalStats,
  calculateYTDReturn,
  calculateDailyReturn,
  validateMetrics
} from './portfolioTracking'

/**
 * Hook to get performance metrics calculated locally
 * Uses data from portfolioTracking.ts instead of unreliable external APIs
 */
export function usePerformanceMetrics() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    calculateMetrics()
  }, [])

  function calculateMetrics() {
    try {
      setLoading(true)
      setError(null)

      // Get current totals from the authoritative source
      const currentStats = getTotalStats()
      const totalValue = parseFloat(currentStats.totalValue)
      const totalCost = parseFloat(currentStats.totalCost)
      const totalPnL = parseFloat(currentStats.totalPnL)
      const totalPnLPct = parseFloat(currentStats.totalPnLPct)

      // Calculate YTD using local function (no external API)
      const ytdStats = calculateYTDReturn()

      // Calculate daily return (returns 0 without reliable historical data)
      const dailyStats = calculateDailyReturn()

      // Validate the calculated metrics
      const validation = validateMetrics({
        ytdReturnPct: ytdStats.ytdReturnPct,
        dailyReturnPct: dailyStats.dailyReturnPct
      })

      if (!validation.valid) {
        console.warn('Metrics validation warnings:', validation.warnings)
      }

      setMetrics({
        totalReturn: totalPnL,
        totalReturnPct: totalPnLPct,
        ytdReturn: ytdStats.ytdReturn,
        ytdReturnPct: ytdStats.ytdReturnPct,
        ytdStartValue: ytdStats.ytdStartValue,
        dailyReturn: dailyStats.dailyReturn,
        dailyReturnPct: dailyStats.dailyReturnPct,
        yesterdayValue: dailyStats.yesterdayValue,
        bestDay: null,
        worstDay: null
      })

    } catch (err: unknown) {
      console.error('Error calculating metrics:', err)
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)

      // Fallback to basic metrics if calculation fails
      const currentStats = getTotalStats()
      setMetrics({
        totalReturn: parseFloat(currentStats.totalPnL),
        totalReturnPct: parseFloat(currentStats.totalPnLPct),
        ytdReturn: 0,
        ytdReturnPct: 0,
        ytdStartValue: parseFloat(currentStats.totalValue),
        dailyReturn: 0,
        dailyReturnPct: 0,
        yesterdayValue: parseFloat(currentStats.totalValue),
        bestDay: null,
        worstDay: null
      })
    } finally {
      setLoading(false)
    }
  }

  return { metrics, loading, error, refetch: calculateMetrics }
}

// Hook para guardar snapshot actual
export function useSaveSnapshot() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function saveSnapshot(snapshot: PortfolioSnapshot) {
    try {
      setSaving(true)
      setError(null)

      const response = await fetch('/api/snapshot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(snapshot)
      })

      if (!response.ok) {
        throw new Error('Error guardando snapshot')
      }

      const data = await response.json()
      return data

    } catch (err: any) {
      console.error('Error saving snapshot:', err)
      setError(err.message)
      throw err
    } finally {
      setSaving(false)
    }
  }

  return { saveSnapshot, saving, error }
}

// Hook para actualizar precios
export function useUpdatePrices() {
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function updatePrices(tickers: string[]) {
    try {
      setUpdating(true)
      setError(null)

      const tickersParam = tickers.join(',')
      const response = await fetch(`/api/prices?tickers=${tickersParam}`)

      if (!response.ok) {
        throw new Error('Error actualizando precios')
      }

      const data = await response.json()
      return data.prices

    } catch (err: any) {
      console.error('Error updating prices:', err)
      setError(err.message)
      throw err
    } finally {
      setUpdating(false)
    }
  }

  return { updatePrices, updating, error }
}
