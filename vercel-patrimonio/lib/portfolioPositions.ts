// Posiciones reales con costes de adquisición para tracking P&L
// Actualizado: 07 Enero 2026

export type Position = {
  id: string
  ticker: string
  isin?: string
  nombre: string
  broker: 'Indexa' | 'Bankinter' | 'Andbank'
  categoria: 'RV' | 'RF' | 'Oro' | 'Cripto' | 'Liquidez'

  // Datos de compra
  shares: number // participaciones/títulos
  avgCost: number // coste medio por participación
  totalCost: number // coste total
  fechaCompra: string

  // Datos actuales (se actualizarán con API)
  currentPrice?: number
  currentValue?: number
  pnl?: number
  pnlPct?: number

  // Histórico
  ytdReturn?: number // Return Year-to-Date
  allTimeHigh?: number
  allTimeLow?: number

  // Metadata
  currency: 'EUR' | 'USD'
  type: 'ETF' | 'Fondo' | 'Acción' | 'Commodity' | 'Cripto' | 'Cash'
  region?: string
  sector?: string
}

// ═══════════════════════════════════════════════════════════════════════════
// INDEXA CAPITAL - POSICIONES REALES
// ═══════════════════════════════════════════════════════════════════════════

export const INDEXA_POSITIONS: Position[] = [
  // RENTA VARIABLE
  {
    id: 'indexa_us500',
    ticker: 'VUSA', // Proxy para tracking
    isin: 'IE00BFPM9V94',
    nombre: 'Vanguard US 500 Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 109.97,
    avgCost: 475.00, // Estimado basado en inversiones históricas
    totalCost: 52238,
    currentPrice: 512.36430,
    currentValue: 56344.70,
    fechaCompra: '2020-01-01', // Inversión inicial estimada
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
    avgCost: 240.00,
    totalCost: 31133,
    currentPrice: 260.31910,
    currentValue: 33768.59,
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
    avgCost: 210.00,
    totalCost: 13018,
    currentPrice: 217.16900,
    currentValue: 13462.31,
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
    avgCost: 280.00,
    totalCost: 11808,
    currentPrice: 300.03670,
    currentValue: 12652.55,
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
    avgCost: 250.00,
    totalCost: 10380,
    currentPrice: 266.41660,
    currentValue: 11061.62,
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
    avgCost: 200.00,
    totalCost: 4456,
    currentPrice: 212.36060,
    currentValue: 4731.39,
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
    avgCost: 110.00,
    totalCost: 21163,
    currentPrice: 114.05220,
    currentValue: 21942.50,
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
    avgCost: 91.00,
    totalCost: 20422,
    currentPrice: 93.19420,
    currentValue: 20914.64,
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
    avgCost: 113.00,
    totalCost: 15460,
    currentPrice: 116.27210,
    currentValue: 15907.19,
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
    avgCost: 107.00,
    totalCost: 12155,
    currentPrice: 110.01440,
    currentValue: 12497.64,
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
    avgCost: 125.00,
    totalCost: 8046,
    currentPrice: 129.09340,
    currentValue: 8309.74,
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
    avgCost: 11.30,
    totalCost: 4157,
    currentPrice: 11.61700,
    currentValue: 4273.78,
    fechaCompra: '2020-01-01',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'EM Gov Bonds'
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// BANKINTER - POSICIONES REALES
// ═══════════════════════════════════════════════════════════════════════════

export const BANKINTER_POSITIONS: Position[] = [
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
    currentPrice: 27.260, // Compra reciente
    currentValue: 3271.20,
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
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Nuclear/Uranium'
  },
  {
    id: 'bankinter_xrs2',
    ticker: 'XRS2',
    isin: 'IE00BJZ2DD79',
    nombre: 'iShares Russell 2000 Small Cap',
    broker: 'Bankinter',
    categoria: 'RV',
    shares: 9, // Remanente tras venta parcial
    avgCost: 320.15,
    totalCost: 2881.35,
    currentPrice: 320.15,
    currentValue: 2881.35,
    fechaCompra: '2024-01-01', // Estimado
    currency: 'EUR',
    type: 'ETF',
    region: 'USA',
    sector: 'Small Cap'
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// ANDBANK - POSICIONES
// ═══════════════════════════════════════════════════════════════════════════

export const ANDBANK_POSITIONS: Position[] = [
  {
    id: 'andbank_wf',
    ticker: 'WFCREDIT', // No tiene ticker público
    isin: undefined,
    nombre: 'WF Euro Credit Total Return',
    broker: 'Andbank',
    categoria: 'RF',
    shares: 1, // Fondos se manejan como valor total
    avgCost: 170000,
    totalCost: 170000,
    currentPrice: 174000,
    currentValue: 174000,
    fechaCompra: '2022-01-01', // Estimado
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Corp Bonds'
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// ORO Y CRIPTO
// ═══════════════════════════════════════════════════════════════════════════

export const OTHER_POSITIONS: Position[] = [
  {
    id: 'oro_fisico',
    ticker: 'GOLD',
    isin: undefined,
    nombre: 'Oro Físico',
    broker: 'Andbank', // Custodia
    categoria: 'Oro',
    shares: 1,
    avgCost: 35000,
    totalCost: 35000,
    currentPrice: 36409,
    currentValue: 36409,
    fechaCompra: '2021-01-01',
    currency: 'EUR',
    type: 'Commodity'
  },
  {
    id: 'bitcoin',
    ticker: 'BTC-EUR',
    isin: undefined,
    nombre: 'Bitcoin',
    broker: 'Bankinter', // GDAF
    categoria: 'Cripto',
    shares: 1,
    avgCost: 178500,
    totalCost: 178500,
    currentPrice: 85000,
    currentValue: 85000,
    fechaCompra: '2021-01-01',
    currency: 'EUR',
    type: 'Cripto'
  },
  {
    id: 'ethereum',
    ticker: 'ETH-EUR',
    isin: undefined,
    nombre: 'Ethereum',
    broker: 'Bankinter', // GDAF
    categoria: 'Cripto',
    shares: 1,
    avgCost: 26500,
    totalCost: 26500,
    currentPrice: 12321,
    currentValue: 12321,
    fechaCompra: '2021-01-01',
    currency: 'EUR',
    type: 'Cripto'
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// CONSOLIDADO
// ═══════════════════════════════════════════════════════════════════════════

export const ALL_POSITIONS: Position[] = [
  ...INDEXA_POSITIONS,
  ...BANKINTER_POSITIONS,
  ...ANDBANK_POSITIONS,
  ...OTHER_POSITIONS
]

// Funciones auxiliares
export function calculatePnL(position: Position): {
  pnl: number
  pnlPct: number
  currentValue: number
} {
  const currentPrice = position.currentPrice || position.avgCost
  const currentValue = position.shares * currentPrice
  const pnl = currentValue - position.totalCost
  const pnlPct = (pnl / position.totalCost) * 100

  return { pnl, pnlPct, currentValue }
}

export function getTotalPnL(positions: Position[]): {
  totalCost: number
  totalValue: number
  totalPnL: number
  totalPnLPct: number
} {
  const totalCost = positions.reduce((sum, p) => sum + p.totalCost, 0)
  const totalValue = positions.reduce((sum, p) => {
    const price = p.currentPrice || p.avgCost
    return sum + (p.shares * price)
  }, 0)
  const totalPnL = totalValue - totalCost
  const totalPnLPct = (totalPnL / totalCost) * 100

  return { totalCost, totalValue, totalPnL, totalPnLPct }
}

export function getPositionsByCategory(categoria: string): Position[] {
  return ALL_POSITIONS.filter(p => p.categoria === categoria)
}

export function getPositionsByBroker(broker: string): Position[] {
  return ALL_POSITIONS.filter(p => p.broker === broker)
}

// Mapeo de tickers para APIs externas
export const TICKER_MAP: Record<string, string> = {
  // Indexa (usar proxies cotizados)
  'VUSA': 'VUSA.L', // Vanguard S&P 500 (London)
  'VEUR': 'VEUR.L', // Vanguard Europe
  'VFEM': 'VFEM.L', // Vanguard EM
  'VWSC': 'VWSC.L', // Vanguard SC

  // Bankinter
  'EXXY': 'EXXY.DE', // Frankfurt
  'ICOM': 'ICOM.L', // London
  '2B76': '2B76.L', // London
  'NUKL': 'NUKL.L', // London
  'XRS2': 'XRS2.L', // London

  // Oro y Cripto
  'GOLD': 'GC=F', // Gold Futures
  'BTC-EUR': 'BTC-EUR', // Bitcoin
  'ETH-EUR': 'ETH-EUR', // Ethereum
}
