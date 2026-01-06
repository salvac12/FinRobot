// Sistema de tracking con datos reales verificados
// Actualizado: 07 Enero 2026

export type TrackedPosition = {
  id: string
  ticker: string
  isin?: string
  nombre: string
  broker: 'Indexa' | 'Bankinter' | 'Andbank'
  categoria: 'RV' | 'RF'

  // Datos de compra (verificados)
  shares: number
  totalCost: number
  avgCost: number
  fechaCompra: string

  // Datos actuales (del CSV/órdenes)
  currentPrice: number
  currentValue: number

  // P&L calculado
  pnl: number
  pnlPct: number

  // Metadata
  currency: 'EUR'
  type: 'ETF' | 'Fondo'
  region?: string
  sector?: string
}

// ═══════════════════════════════════════════════════════════════════════════
// INDEXA CAPITAL - DATOS VERIFICADOS
// Fuente: Informe fiscal Indexa + CSV posiciones 06/01/2026
// ═══════════════════════════════════════════════════════════════════════════

export const INDEXA_TRACKED: TrackedPosition[] = [
  // RENTA VARIABLE
  {
    id: 'indexa_us500',
    ticker: 'VUSA',
    isin: 'IE00BFPM9V94',
    nombre: 'Vanguard US 500 Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 109.97,
    currentPrice: 512.36430,
    currentValue: 56344.70,
    totalCost: 56344.70 - 18211.08, // Valor actual - P&L latente
    avgCost: (56344.70 - 18211.08) / 109.97,
    pnl: 18211.08,
    pnlPct: (18211.08 / (56344.70 - 18211.08)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    region: 'USA',
    sector: 'Broad Market'
  },
  {
    id: 'indexa_europe',
    ticker: 'VEUR',
    isin: 'IE00BFPM9L96',
    nombre: 'Vanguard European Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 129.72,
    currentPrice: 260.31910,
    currentValue: 33768.59,
    totalCost: 33768.59 - 9321.12,
    avgCost: (33768.59 - 9321.12) / 129.72,
    pnl: 9321.12,
    pnlPct: (9321.12 / (33768.59 - 9321.12)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    region: 'Europa',
    sector: 'Broad Market'
  },
  {
    id: 'indexa_em',
    ticker: 'VFEM',
    isin: 'IE00BFPM9J74',
    nombre: 'Vanguard Emerging Markets Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 61.99,
    currentPrice: 217.16900,
    currentValue: 13462.31,
    totalCost: 13462.31, // Sin dato P&L, asumimos coste = valor
    avgCost: 217.16900,
    pnl: 0, // Desconocido
    pnlPct: 0,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    region: 'Emergentes',
    sector: 'Broad Market'
  },
  {
    id: 'indexa_smallcap',
    ticker: 'VWSC',
    isin: 'IE00BFRTDD83',
    nombre: 'Vanguard Global Small-Cap Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 42.17,
    currentPrice: 300.03670,
    currentValue: 12652.55,
    totalCost: 12652.55 - 2444.17,
    avgCost: (12652.55 - 2444.17) / 42.17,
    pnl: 2444.17,
    pnlPct: (2444.17 / (12652.55 - 2444.17)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    region: 'Global',
    sector: 'Small Cap'
  },
  {
    id: 'indexa_japan',
    ticker: 'VJPN',
    isin: 'IE00BFPM9P35',
    nombre: 'Vanguard Japan Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 41.52,
    currentPrice: 266.41660,
    currentValue: 11061.62,
    totalCost: 11061.62 - 3113.27,
    avgCost: (11061.62 - 3113.27) / 41.52,
    pnl: 3113.27,
    pnlPct: (3113.27 / (11061.62 - 3113.27)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    region: 'Japón',
    sector: 'Broad Market'
  },
  {
    id: 'indexa_pacific',
    ticker: 'VPAC',
    isin: 'IE00BGCC5G60',
    nombre: 'Vanguard Pacific ex-Japan Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 22.28,
    currentPrice: 212.36060,
    currentValue: 4731.39,
    totalCost: 4731.39 - 874.89,
    avgCost: (4731.39 - 874.89) / 22.28,
    pnl: 874.89,
    pnlPct: (874.89 / (4731.39 - 874.89)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    region: 'Asia-Pacífico',
    sector: 'Broad Market'
  },

  // RENTA FIJA
  {
    id: 'indexa_goveur',
    ticker: 'VGOV',
    isin: 'IE00BFPM9W02',
    nombre: 'Vanguard Eurozone Government Bond Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 192.39,
    currentPrice: 114.05220,
    currentValue: 21942.50,
    totalCost: 21942.50 - 67.89,
    avgCost: (21942.50 - 67.89) / 192.39,
    pnl: 67.89,
    pnlPct: (67.89 / (21942.50 - 67.89)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Gov Bonds'
  },
  {
    id: 'indexa_govusd',
    ticker: 'VGOV',
    isin: 'IE00BF6T7R10',
    nombre: 'Vanguard U.S. Government Bond Index EUR Hedged - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 224.42,
    currentPrice: 93.19420,
    currentValue: 20914.64,
    totalCost: 20914.64 - 930.56,
    avgCost: (20914.64 - 930.56) / 224.42,
    pnl: 930.56,
    pnlPct: (930.56 / (20914.64 - 930.56)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Gov Bonds'
  },
  {
    id: 'indexa_corpeur',
    ticker: 'VCOR',
    isin: 'IE00BFPM9X19',
    nombre: 'Vanguard Euro Investment Grade Bond Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 136.81,
    currentPrice: 116.27210,
    currentValue: 15907.19,
    totalCost: 15907.19 - 0.35,
    avgCost: (15907.19 - 0.35) / 136.81,
    pnl: 0.35,
    pnlPct: (0.35 / (15907.19 - 0.35)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Corp Bonds'
  },
  {
    id: 'indexa_corpusd',
    ticker: 'VCOR',
    isin: 'IE00BZ04LQ92',
    nombre: 'Vanguard U.S. Investment Grade Bond Index EUR Hedged - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 113.60,
    currentPrice: 110.01440,
    currentValue: 12497.64,
    totalCost: 12497.64 - 714.21,
    avgCost: (12497.64 - 714.21) / 113.60,
    pnl: 714.21,
    pnlPct: (714.21 / (12497.64 - 714.21)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Corp Bonds'
  },
  {
    id: 'indexa_inflation',
    ticker: 'VINF',
    isin: 'IE00BGCZ0719',
    nombre: 'Vanguard Eurozone Inflation-Linked Bond Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 64.37,
    currentPrice: 129.09340,
    currentValue: 8309.74,
    totalCost: 8309.74 - 407.41,
    avgCost: (8309.74 - 407.41) / 64.37,
    pnl: 407.41,
    pnlPct: (407.41 / (8309.74 - 407.41)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Inflation Bonds'
  },
  {
    id: 'indexa_emgov',
    ticker: 'IEAG',
    isin: 'IE0000J01ZR0',
    nombre: 'iShares Emerging Markets Government Bond Index EUR - Class D',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 367.89,
    currentPrice: 11.61700,
    currentValue: 4273.78,
    totalCost: 4273.78 - 160.63,
    avgCost: (4273.78 - 160.63) / 367.89,
    pnl: 160.63,
    pnlPct: (160.63 / (4273.78 - 160.63)) * 100,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'EM Gov Bonds'
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// BANKINTER - DATOS VERIFICADOS
// Fuente: Órdenes ejecutadas 05/01/2026
// ═══════════════════════════════════════════════════════════════════════════

export const BANKINTER_TRACKED: TrackedPosition[] = [
  {
    id: 'bankinter_exxy',
    ticker: 'EXXY',
    isin: 'DE000A0H0728',
    nombre: 'iShares STOXX Europe 600 Basic Resources',
    broker: 'Bankinter',
    categoria: 'RV',
    shares: 120,
    avgCost: 27.260,
    totalCost: 3271.20,
    currentPrice: 27.260,
    currentValue: 3271.20,
    pnl: 0,
    pnlPct: 0,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    region: 'Europa',
    sector: 'Basic Resources'
  },
  {
    id: 'bankinter_icom',
    ticker: 'ICOM',
    isin: 'IE00B6R52036',
    nombre: 'iShares Diversified Commodity Swap',
    broker: 'Bankinter',
    categoria: 'RV',
    shares: 270,
    avgCost: 34.345,
    totalCost: 9273.15,
    currentPrice: 34.345,
    currentValue: 9273.15,
    pnl: 0,
    pnlPct: 0,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Commodities'
  },
  {
    id: 'bankinter_2b76',
    ticker: '2B76',
    isin: 'IE00BKPT2S34',
    nombre: 'iShares MSCI Europe Basic Resources',
    broker: 'Bankinter',
    categoria: 'RV',
    shares: 2208,
    avgCost: 4.54,
    totalCost: 10023.52,
    currentPrice: 4.54,
    currentValue: 10023.52,
    pnl: 0,
    pnlPct: 0,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    region: 'Europa',
    sector: 'Basic Resources'
  },
  {
    id: 'bankinter_nukl',
    ticker: 'NUKL',
    isin: 'IE000M7V94E1',
    nombre: 'VanEck Uranium and Nuclear Technologies',
    broker: 'Bankinter',
    categoria: 'RV',
    shares: 100,
    avgCost: 49.970,
    totalCost: 4997.00,
    currentPrice: 49.970,
    currentValue: 4997.00,
    pnl: 0,
    pnlPct: 0,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Nuclear/Uranium'
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// CONSOLIDADO
// ═══════════════════════════════════════════════════════════════════════════

export const ALL_TRACKED_POSITIONS: TrackedPosition[] = [
  ...INDEXA_TRACKED,
  ...BANKINTER_TRACKED
]

// ═══════════════════════════════════════════════════════════════════════════
// FUNCIONES DE CÁLCULO
// ═══════════════════════════════════════════════════════════════════════════

export function getTotalStats() {
  const totalCost = ALL_TRACKED_POSITIONS.reduce((sum, p) => sum + p.totalCost, 0)
  const totalValue = ALL_TRACKED_POSITIONS.reduce((sum, p) => sum + p.currentValue, 0)
  const totalPnL = ALL_TRACKED_POSITIONS.reduce((sum, p) => sum + p.pnl, 0)
  const totalPnLPct = (totalPnL / totalCost) * 100

  return {
    totalCost: totalCost.toFixed(2),
    totalValue: totalValue.toFixed(2),
    totalPnL: totalPnL.toFixed(2),
    totalPnLPct: totalPnLPct.toFixed(2),
    positionsCount: ALL_TRACKED_POSITIONS.length
  }
}

export function getStatsByBroker(broker: 'Indexa' | 'Bankinter') {
  const positions = ALL_TRACKED_POSITIONS.filter(p => p.broker === broker)
  const totalCost = positions.reduce((sum, p) => sum + p.totalCost, 0)
  const totalValue = positions.reduce((sum, p) => sum + p.currentValue, 0)
  const totalPnL = positions.reduce((sum, p) => sum + p.pnl, 0)
  const totalPnLPct = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0

  return {
    broker,
    totalCost: totalCost.toFixed(2),
    totalValue: totalValue.toFixed(2),
    totalPnL: totalPnL.toFixed(2),
    totalPnLPct: totalPnLPct.toFixed(2),
    positionsCount: positions.length
  }
}

export function getStatsByCategory(categoria: 'RV' | 'RF') {
  const positions = ALL_TRACKED_POSITIONS.filter(p => p.categoria === categoria)
  const totalCost = positions.reduce((sum, p) => sum + p.totalCost, 0)
  const totalValue = positions.reduce((sum, p) => sum + p.currentValue, 0)
  const totalPnL = positions.reduce((sum, p) => sum + p.pnl, 0)
  const totalPnLPct = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0

  return {
    categoria,
    totalCost: totalCost.toFixed(2),
    totalValue: totalValue.toFixed(2),
    totalPnL: totalPnL.toFixed(2),
    totalPnLPct: totalPnLPct.toFixed(2),
    positionsCount: positions.length
  }
}

export function getTopGainers(limit: number = 5) {
  return [...ALL_TRACKED_POSITIONS]
    .sort((a, b) => b.pnlPct - a.pnlPct)
    .slice(0, limit)
}

export function getTopLosers(limit: number = 5) {
  return [...ALL_TRACKED_POSITIONS]
    .sort((a, b) => a.pnlPct - b.pnlPct)
    .slice(0, limit)
}

// Datos verificados
export const VERIFICATION_DATE = '2026-01-07'
export const TOTAL_POSITIONS_TRACKED = ALL_TRACKED_POSITIONS.length
export const TOTAL_COST_TRACKED = ALL_TRACKED_POSITIONS.reduce((sum, p) => sum + p.totalCost, 0)
export const TOTAL_VALUE_TRACKED = ALL_TRACKED_POSITIONS.reduce((sum, p) => sum + p.currentValue, 0)
export const TOTAL_PNL_TRACKED = ALL_TRACKED_POSITIONS.reduce((sum, p) => sum + p.pnl, 0)
