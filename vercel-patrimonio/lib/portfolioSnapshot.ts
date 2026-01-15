// Sistema de snapshots históricos para tracking de performance
// Guarda datos diarios en Vercel KV

export type PortfolioSnapshot = {
  timestamp: string // ISO date
  date: string // YYYY-MM-DD for easy querying
  totalValue: number
  totalCost: number
  totalPnL: number
  totalPnLPct: number

  // Breakdown por categoría
  rvValue: number
  rvCost: number
  rvPnL: number
  rvPnLPct: number

  rfValue: number
  rfCost: number
  rfPnL: number
  rfPnLPct: number

  // Breakdown por broker
  indexaValue: number
  indexaPnL: number
  bankinterValue: number
  bankinterPnL: number
  andbankValue: number
  andbankPnL: number

  // Otros activos
  oroValue: number
  oroPnL: number
  criptoValue: number
  criptoPnL: number
  liquidezValue: number

  // Posiciones individuales (precios)
  positions: PositionSnapshot[]
}

export type PositionSnapshot = {
  id: string
  ticker: string
  currentPrice: number
  currentValue: number
  shares: number
}

export type PerformanceMetrics = {
  // Total desde compra
  totalReturn: number
  totalReturnPct: number

  // Year to Date (desde 01/01/2026)
  ytdReturn: number
  ytdReturnPct: number
  ytdStartValue: number

  // Diario (vs ayer)
  dailyReturn: number
  dailyReturnPct: number
  yesterdayValue: number

  // Mejor/Peor día
  bestDay: {
    date: string
    return: number
    returnPct: number
  } | null
  worstDay: {
    date: string
    return: number
    returnPct: number
  } | null
}

// Funciones para calcular métricas
export function calculatePerformanceMetrics(
  snapshots: PortfolioSnapshot[],
  currentSnapshot: PortfolioSnapshot
): PerformanceMetrics {
  if (snapshots.length === 0) {
    return {
      totalReturn: currentSnapshot.totalPnL,
      totalReturnPct: currentSnapshot.totalPnLPct,
      ytdReturn: 0,
      ytdReturnPct: 0,
      ytdStartValue: currentSnapshot.totalValue,
      dailyReturn: 0,
      dailyReturnPct: 0,
      yesterdayValue: currentSnapshot.totalValue,
      bestDay: null,
      worstDay: null
    }
  }

  // Ordenar por fecha
  const sortedSnapshots = [...snapshots].sort((a, b) =>
    new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  )

  // Total desde compra
  const totalReturn = currentSnapshot.totalPnL
  const totalReturnPct = currentSnapshot.totalPnLPct

  // YTD - buscar snapshot del 01/01/2026
  const ytdStart = sortedSnapshots.find(s => s.date.startsWith('2026-01-01'))
  const ytdStartValue = ytdStart?.totalValue || currentSnapshot.totalCost
  const ytdReturn = currentSnapshot.totalValue - ytdStartValue
  const ytdReturnPct = ((ytdReturn / ytdStartValue) * 100)

  // Diario - último snapshot
  const yesterday = sortedSnapshots[sortedSnapshots.length - 1]
  const yesterdayValue = yesterday?.totalValue || currentSnapshot.totalValue
  const dailyReturn = currentSnapshot.totalValue - yesterdayValue
  const dailyReturnPct = yesterdayValue > 0 ? ((dailyReturn / yesterdayValue) * 100) : 0

  // Calcular mejor y peor día
  let bestDay: PerformanceMetrics['bestDay'] = null
  let worstDay: PerformanceMetrics['worstDay'] = null
  let maxReturn = -Infinity
  let minReturn = Infinity

  for (let i = 1; i < sortedSnapshots.length; i++) {
    const prev = sortedSnapshots[i - 1]
    const curr = sortedSnapshots[i]
    if (!prev || !curr) continue
    const dayReturn = curr.totalValue - prev.totalValue
    const dayReturnPct = (dayReturn / prev.totalValue) * 100

    if (dayReturn > maxReturn) {
      maxReturn = dayReturn
      bestDay = {
        date: curr.date,
        return: dayReturn,
        returnPct: dayReturnPct
      }
    }

    if (dayReturn < minReturn) {
      minReturn = dayReturn
      worstDay = {
        date: curr.date,
        return: dayReturn,
        returnPct: dayReturnPct
      }
    }
  }

  return {
    totalReturn,
    totalReturnPct,
    ytdReturn,
    ytdReturnPct,
    ytdStartValue,
    dailyReturn,
    dailyReturnPct,
    yesterdayValue,
    bestDay,
    worstDay
  }
}

// Helper para generar key de Vercel KV
export function getSnapshotKey(date: string): string {
  return `snapshot:${date}`
}

export function getSnapshotListKey(): string {
  return 'snapshots:dates'
}

// Helper para formatear fechas
export function formatDateForSnapshot(date: Date = new Date()): string {
  return date.toISOString().split('T')[0] as string // YYYY-MM-DD
}

export function formatTimestampForSnapshot(date: Date = new Date()): string {
  return date.toISOString()
}
