// Portfolio Tracking System with Real Purchase Data
// Updated: 15 January 2026
// Data sources: Indexa CSV, Andbank orders, Bankinter orders

export type TrackedPosition = {
  id: string
  ticker: string
  isin: string
  nombre: string
  broker: 'Indexa' | 'Bankinter' | 'Andbank'
  categoria: 'RV' | 'RF' | 'Commodities' | 'Gold' | 'Nuclear'

  // Purchase data (verified)
  shares: number
  avgCost: number
  totalCost: number
  fechaCompra: string

  // Current data
  currentPrice: number
  currentValue: number

  // P&L calculated
  pnl: number
  pnlPct: number

  // Metadata
  currency: 'EUR' | 'USD' | 'GBP'
  type: 'ETF' | 'Fondo' | 'Accion'
  region?: string
  sector?: string

  // Yahoo Finance ticker for live prices (null = use broker NAV)
  yahooTicker?: string | null
}

// =============================================================================
// YAHOO FINANCE TICKER MAPPING
// Maps internal tickers to Yahoo Finance symbols for live price updates
// =============================================================================

export const YAHOO_TICKER_MAP: Record<string, string | null> = {
  // INDEXA - Institutional funds (no live prices, use broker NAV)
  'VUSA': null,
  'VEUR': null,
  'VFEM': null,
  'VWSC': null,
  'VJPN': null,
  'VPAC': null,
  'VGOV': null,
  'VGOV-USD': null,
  'VCOR': null,
  'VCOR-USD': null,
  'VINF': null,
  'IEAG': null,

  // ANDBANK
  'WFECTR': null,      // WF Euro Credit - fund
  'MYSP500': null,     // MyInvestor - fund
  'LLY': 'LLY',        // Eli Lilly
  'CEG': 'CEG',        // Constellation Energy
  'GEV': 'GEV',        // GE Vernova
  'CSPX': 'CSPX.L',    // iShares Core S&P 500
  'IHE': 'IUHC.L',     // iShares Healthcare
  'DFEN': 'DFEN.DE',   // VanEck Defense

  // BANKINTER
  'BRK.B': 'BRK-B',    // Berkshire Hathaway
  'GLDM': null,        // Amundi Gold BUGS - not available
  'EXXY': 'EXXY.DE',   // iShares Commodity
  'IS3V': 'IS3V.DE',   // iShares Inflation
  'IS0E': 'IS0E.DE',   // iShares Gold Producers
  'NUKL': 'NUKL.DE',   // VanEck Uranium
}

// Get Yahoo Finance ticker for a position
export function getYahooTicker(ticker: string): string | null {
  return YAHOO_TICKER_MAP[ticker] ?? null
}

// Get all tickers that have live prices available
export function getTickersWithLivePrices(): string[] {
  return Object.entries(YAHOO_TICKER_MAP)
    .filter(([_, yahoo]) => yahoo !== null)
    .map(([_, yahoo]) => yahoo as string)
}

// =============================================================================
// INDEXA CAPITAL - Real Data
// Source: Indexa CSV 14/01/2026
// Investment: €180,000 on 18/02/2022
// =============================================================================

const INDEXA_TOTAL_COST = 180000
const INDEXA_CURRENT_VALUE = 219740.02
const INDEXA_PURCHASE_DATE = '2022-02-18'

// Helper to calculate proportional cost
function calcIndexaCost(currentValue: number): number {
  return (currentValue / INDEXA_CURRENT_VALUE) * INDEXA_TOTAL_COST
}

export const INDEXA_TRACKED: TrackedPosition[] = [
  // RENTA VARIABLE
  {
    id: 'indexa_us500',
    ticker: 'VUSA',
    isin: 'IE00BFPM9V94',
    nombre: 'Vanguard US 500 Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 110.00,
    currentPrice: 524.40,
    currentValue: 57668.64,
    totalCost: calcIndexaCost(57668.64),
    avgCost: calcIndexaCost(57668.64) / 110.00,
    pnl: 57668.64 - calcIndexaCost(57668.64),
    pnlPct: ((57668.64 - calcIndexaCost(57668.64)) / calcIndexaCost(57668.64)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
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
    shares: 129.70,
    currentPrice: 266.81,
    currentValue: 34610.74,
    totalCost: calcIndexaCost(34610.74),
    avgCost: calcIndexaCost(34610.74) / 129.70,
    pnl: 34610.74 - calcIndexaCost(34610.74),
    pnlPct: ((34610.74 - calcIndexaCost(34610.74)) / calcIndexaCost(34610.74)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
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
    shares: 62.00,
    currentPrice: 224.17,
    currentValue: 13896.54,
    totalCost: calcIndexaCost(13896.54),
    avgCost: calcIndexaCost(13896.54) / 62.00,
    pnl: 13896.54 - calcIndexaCost(13896.54),
    pnlPct: ((13896.54 - calcIndexaCost(13896.54)) / calcIndexaCost(13896.54)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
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
    shares: 42.20,
    currentPrice: 313.23,
    currentValue: 13208.88,
    totalCost: calcIndexaCost(13208.88),
    avgCost: calcIndexaCost(13208.88) / 42.20,
    pnl: 13208.88 - calcIndexaCost(13208.88),
    pnlPct: ((13208.88 - calcIndexaCost(13208.88)) / calcIndexaCost(13208.88)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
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
    shares: 41.50,
    currentPrice: 273.10,
    currentValue: 11339.18,
    totalCost: calcIndexaCost(11339.18),
    avgCost: calcIndexaCost(11339.18) / 41.50,
    pnl: 11339.18 - calcIndexaCost(11339.18),
    pnlPct: ((11339.18 - calcIndexaCost(11339.18)) / calcIndexaCost(11339.18)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
    currency: 'EUR',
    type: 'Fondo',
    region: 'Japon',
    sector: 'Broad Market'
  },
  {
    id: 'indexa_pacific',
    ticker: 'VPAC',
    isin: 'IE00BGCC5G60',
    nombre: 'Vanguard Pacific ex-Japan Stock Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RV',
    shares: 22.30,
    currentPrice: 215.05,
    currentValue: 4791.37,
    totalCost: calcIndexaCost(4791.37),
    avgCost: calcIndexaCost(4791.37) / 22.30,
    pnl: 4791.37 - calcIndexaCost(4791.37),
    pnlPct: ((4791.37 - calcIndexaCost(4791.37)) / calcIndexaCost(4791.37)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
    currency: 'EUR',
    type: 'Fondo',
    region: 'Asia-Pacifico',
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
    shares: 192.40,
    currentPrice: 114.94,
    currentValue: 22113.73,
    totalCost: calcIndexaCost(22113.73),
    avgCost: calcIndexaCost(22113.73) / 192.40,
    pnl: 22113.73 - calcIndexaCost(22113.73),
    pnlPct: ((22113.73 - calcIndexaCost(22113.73)) / calcIndexaCost(22113.73)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Gov Bonds EUR'
  },
  {
    id: 'indexa_govusd',
    ticker: 'VGOV-USD',
    isin: 'IE00BF6T7R10',
    nombre: 'Vanguard U.S. Government Bond Index EUR Hedged - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 224.40,
    currentPrice: 93.29,
    currentValue: 20936.70,
    totalCost: calcIndexaCost(20936.70),
    avgCost: calcIndexaCost(20936.70) / 224.40,
    pnl: 20936.70 - calcIndexaCost(20936.70),
    pnlPct: ((20936.70 - calcIndexaCost(20936.70)) / calcIndexaCost(20936.70)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Gov Bonds USA'
  },
  {
    id: 'indexa_corpeur',
    ticker: 'VCOR',
    isin: 'IE00BFPM9X19',
    nombre: 'Vanguard Euro Investment Grade Bond Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 136.80,
    currentPrice: 116.92,
    currentValue: 15996.48,
    totalCost: calcIndexaCost(15996.48),
    avgCost: calcIndexaCost(15996.48) / 136.80,
    pnl: 15996.48 - calcIndexaCost(15996.48),
    pnlPct: ((15996.48 - calcIndexaCost(15996.48)) / calcIndexaCost(15996.48)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Corp Bonds EUR'
  },
  {
    id: 'indexa_corpusd',
    ticker: 'VCOR-USD',
    isin: 'IE00BZ04LQ92',
    nombre: 'Vanguard U.S. Investment Grade Bond Index EUR Hedged - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 113.60,
    currentPrice: 110.20,
    currentValue: 12518.29,
    totalCost: calcIndexaCost(12518.29),
    avgCost: calcIndexaCost(12518.29) / 113.60,
    pnl: 12518.29 - calcIndexaCost(12518.29),
    pnlPct: ((12518.29 - calcIndexaCost(12518.29)) / calcIndexaCost(12518.29)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Corp Bonds USA'
  },
  {
    id: 'indexa_inflation',
    ticker: 'VINF',
    isin: 'IE00BGCZ0719',
    nombre: 'Vanguard Eurozone Inflation-Linked Bond Index EUR - Ins Plus',
    broker: 'Indexa',
    categoria: 'RF',
    shares: 64.40,
    currentPrice: 130.36,
    currentValue: 8391.21,
    totalCost: calcIndexaCost(8391.21),
    avgCost: calcIndexaCost(8391.21) / 64.40,
    pnl: 8391.21 - calcIndexaCost(8391.21),
    pnlPct: ((8391.21 - calcIndexaCost(8391.21)) / calcIndexaCost(8391.21)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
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
    shares: 368.00,
    currentPrice: 11.60,
    currentValue: 4268.26,
    totalCost: calcIndexaCost(4268.26),
    avgCost: calcIndexaCost(4268.26) / 368.00,
    pnl: 4268.26 - calcIndexaCost(4268.26),
    pnlPct: ((4268.26 - calcIndexaCost(4268.26)) / calcIndexaCost(4268.26)) * 100,
    fechaCompra: INDEXA_PURCHASE_DATE,
    currency: 'EUR',
    type: 'Fondo',
    sector: 'EM Gov Bonds'
  }
]

// =============================================================================
// ANDBANK - Real Purchase Data
// Source: Order confirmations and "Cartera con fechas.xlsx"
// =============================================================================

export const ANDBANK_TRACKED: TrackedPosition[] = [
  {
    id: 'andbank_wf_credit',
    ticker: 'WFECTR',
    isin: 'LU1164219682',
    nombre: 'WF Euro Credit Total Return A Acc EUR',
    broker: 'Andbank',
    categoria: 'RF',
    shares: 1135.71,
    avgCost: 149.42,
    totalCost: 1135.71 * 149.42,
    currentPrice: 151.94,
    currentValue: 172559.63,
    pnl: 172559.63 - (1135.71 * 149.42),
    pnlPct: ((172559.63 - (1135.71 * 149.42)) / (1135.71 * 149.42)) * 100,
    fechaCompra: '2025-03-14',
    currency: 'EUR',
    type: 'Fondo',
    sector: 'Corp Bonds EUR'
  },
  {
    id: 'andbank_myinvestor',
    ticker: 'MYSP500',
    isin: 'ES0165242001',
    nombre: 'MyInvestor S&P500 Equiponderado',
    broker: 'Andbank',
    categoria: 'RV',
    shares: 41433.24,
    avgCost: 1.2065,
    totalCost: 41433.24 * 1.2065,
    currentPrice: 1.31,
    currentValue: 54175.20,
    pnl: 54175.20 - (41433.24 * 1.2065),
    pnlPct: ((54175.20 - (41433.24 * 1.2065)) / (41433.24 * 1.2065)) * 100,
    fechaCompra: '2025-03-14',
    currency: 'EUR',
    type: 'Fondo',
    region: 'USA',
    sector: 'S&P 500 Equal Weight'
  },
  {
    id: 'andbank_lly',
    ticker: 'LLY',
    isin: 'US5324571083',
    nombre: 'Eli Lilly & Co',
    broker: 'Andbank',
    categoria: 'RV',
    shares: 22,
    avgCost: 925.50,
    totalCost: 22 * 925.50,
    currentPrice: 920.10,
    currentValue: 20207.00,
    pnl: 20207.00 - (22 * 925.50),
    pnlPct: ((20207.00 - (22 * 925.50)) / (22 * 925.50)) * 100,
    fechaCompra: '2026-01-14',
    currency: 'USD',
    type: 'Accion',
    region: 'USA',
    sector: 'Healthcare - Pharma'
  },
  {
    id: 'andbank_ceg',
    ticker: 'CEG',
    isin: 'US21037T1097',
    nombre: 'Constellation Energy',
    broker: 'Andbank',
    categoria: 'RV',
    shares: 71,
    avgCost: 330.94,
    totalCost: 71 * 330.94,
    currentPrice: 280.82,
    currentValue: 19938.44,
    pnl: 19938.44 - (71 * 330.94),
    pnlPct: ((19938.44 - (71 * 330.94)) / (71 * 330.94)) * 100,
    fechaCompra: '2026-01-14',
    currency: 'USD',
    type: 'Accion',
    region: 'USA',
    sector: 'Nuclear Energy'
  },
  {
    id: 'andbank_gev',
    ticker: 'GEV',
    isin: 'US36828A1016',
    nombre: 'GE Vernova LLC',
    broker: 'Andbank',
    categoria: 'RV',
    shares: 19,
    avgCost: 651.31,
    totalCost: 19 * 651.31,
    currentPrice: 548.53,
    currentValue: 10422.02,
    pnl: 10422.02 - (19 * 651.31),
    pnlPct: ((10422.02 - (19 * 651.31)) / (19 * 651.31)) * 100,
    fechaCompra: '2026-01-14',
    currency: 'USD',
    type: 'Accion',
    region: 'USA',
    sector: 'Nuclear Energy'
  },
  {
    id: 'andbank_cspx',
    ticker: 'CSPX',
    isin: 'IE00B5BMR087',
    nombre: 'iShares Core S&P 500 UCITS ETF',
    broker: 'Andbank',
    categoria: 'RV',
    shares: 100,
    avgCost: 637.45,
    totalCost: 100 * 637.45,
    currentPrice: 635.10,
    currentValue: 63510.00,
    pnl: 63510.00 - (100 * 637.45),
    pnlPct: ((63510.00 - (100 * 637.45)) / (100 * 637.45)) * 100,
    fechaCompra: '2026-01-14',
    currency: 'EUR',
    type: 'ETF',
    region: 'USA',
    sector: 'S&P 500'
  },
  {
    id: 'andbank_healthcare',
    ticker: 'IHE',
    isin: 'IE00B43HR379',
    nombre: 'iShares S&P 500 Health Care Sector UCITS ETF',
    broker: 'Andbank',
    categoria: 'RV',
    shares: 2000,
    avgCost: 10.854,
    totalCost: 2000 * 10.854,
    currentPrice: 10.80,
    currentValue: 21608.00,
    pnl: 21608.00 - (2000 * 10.854),
    pnlPct: ((21608.00 - (2000 * 10.854)) / (2000 * 10.854)) * 100,
    fechaCompra: '2026-01-14',
    currency: 'EUR',
    type: 'ETF',
    region: 'USA',
    sector: 'Healthcare'
  },
  {
    id: 'andbank_defense',
    ticker: 'DFEN',
    isin: 'IE000YYE6WK5',
    nombre: 'VanEck Defense UCITS ETF',
    broker: 'Andbank',
    categoria: 'RV',
    shares: 200,
    avgCost: 62.40,
    totalCost: 200 * 62.40,
    currentPrice: 62.31,
    currentValue: 12462.00,
    pnl: 12462.00 - (200 * 62.40),
    pnlPct: ((12462.00 - (200 * 62.40)) / (200 * 62.40)) * 100,
    fechaCompra: '2026-01-14',
    currency: 'EUR',
    type: 'ETF',
    region: 'Global',
    sector: 'Defense'
  }
]

// =============================================================================
// BANKINTER - Real Purchase Data
// Source: Order confirmations and "Cartera con fechas.xlsx"
// =============================================================================

export const BANKINTER_TRACKED: TrackedPosition[] = [
  {
    id: 'bankinter_brk',
    ticker: 'BRK.B',
    isin: 'US0846707026',
    nombre: 'Berkshire Hathaway Inc Class B',
    broker: 'Bankinter',
    categoria: 'RV',
    shares: 20,
    avgCost: 470.60,
    totalCost: 20 * 470.60,
    currentPrice: 493.88,
    currentValue: 9877.60,
    pnl: 9877.60 - (20 * 470.60),
    pnlPct: ((9877.60 - (20 * 470.60)) / (20 * 470.60)) * 100,
    fechaCompra: '2024-12-09',
    currency: 'USD',
    type: 'Accion',
    region: 'USA',
    sector: 'Conglomerate'
  },
  {
    id: 'bankinter_gold_bugs',
    ticker: 'GLDM',
    isin: 'LU2611731824',
    nombre: 'Amundi NYSE Arca Gold BUGS UCITS ETF Dist',
    broker: 'Bankinter',
    categoria: 'Gold',
    shares: 400,
    avgCost: 28.00,
    totalCost: 400 * 28.00,
    currentPrice: 67.06,
    currentValue: 26824.00,
    pnl: 26824.00 - (400 * 28.00),
    pnlPct: ((26824.00 - (400 * 28.00)) / (400 * 28.00)) * 100,
    fechaCompra: '2024-12-09',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Gold Miners'
  },
  {
    id: 'bankinter_commodity',
    ticker: 'EXXY',
    isin: 'DE000A0H0728',
    nombre: 'iShares Diversified Commodity Swap UCITS ETF',
    broker: 'Bankinter',
    categoria: 'Commodities',
    shares: 120,
    avgCost: 27.26,
    totalCost: 120 * 27.26,
    currentPrice: 28.32,
    currentValue: 3398.40,
    pnl: 3398.40 - (120 * 27.26),
    pnlPct: ((3398.40 - (120 * 27.26)) / (120 * 27.26)) * 100,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Commodities'
  },
  {
    id: 'bankinter_inflation',
    ticker: 'IS3V',
    isin: 'IE00BKPT2S34',
    nombre: 'iShares Global Inflation Linked Govt Bond UCITS ETF',
    broker: 'Bankinter',
    categoria: 'RF',
    shares: 2208,
    avgCost: 4.53,
    totalCost: 2208 * 4.53,
    currentPrice: 4.59,
    currentValue: 10134.72,
    pnl: 10134.72 - (2208 * 4.53),
    pnlPct: ((10134.72 - (2208 * 4.53)) / (2208 * 4.53)) * 100,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Inflation Bonds'
  },
  {
    id: 'bankinter_gold_producers',
    ticker: 'IS0E',
    isin: 'IE00B6R52Q36',
    nombre: 'iShares Gold Producers UCITS ETF',
    broker: 'Bankinter',
    categoria: 'Gold',
    shares: 270,
    avgCost: 34.345,
    totalCost: 270 * 34.345,
    currentPrice: 37.88,
    currentValue: 10227.60,
    pnl: 10227.60 - (270 * 34.345),
    pnlPct: ((10227.60 - (270 * 34.345)) / (270 * 34.345)) * 100,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Gold Miners'
  },
  {
    id: 'bankinter_uranium',
    ticker: 'NUKL',
    isin: 'IE000M7V94E1',
    nombre: 'VanEck Uranium and Nuclear Technologies UCITS ETF',
    broker: 'Bankinter',
    categoria: 'Nuclear',
    shares: 100,
    avgCost: 49.97,
    totalCost: 100 * 49.97,
    currentPrice: 49.97,
    currentValue: 4997.00,
    pnl: 0,
    pnlPct: 0,
    fechaCompra: '2026-01-05',
    currency: 'EUR',
    type: 'ETF',
    sector: 'Nuclear/Uranium'
  }
]

// =============================================================================
// CONSOLIDATED
// =============================================================================

export const ALL_TRACKED_POSITIONS: TrackedPosition[] = [
  ...INDEXA_TRACKED,
  ...ANDBANK_TRACKED,
  ...BANKINTER_TRACKED
]

// =============================================================================
// CALCULATION FUNCTIONS
// =============================================================================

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

export function getStatsByBroker(broker: 'Indexa' | 'Bankinter' | 'Andbank') {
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

export function getStatsByCategory(categoria: TrackedPosition['categoria']) {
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

// =============================================================================
// HOLDING PERIOD & ANNUALIZED RETURNS
// =============================================================================

export function calculateHoldingDays(fechaCompra: string): number {
  const purchase = new Date(fechaCompra)
  const today = new Date()
  return Math.floor((today.getTime() - purchase.getTime()) / (1000 * 60 * 60 * 24))
}

export function calculateAnnualizedReturn(pnlPct: number, holdingDays: number): number {
  if (holdingDays <= 0) return 0
  return pnlPct * (365 / holdingDays)
}

export function getPositionsWithMetrics(): (TrackedPosition & {
  holdingDays: number
  annualizedReturn: number
})[] {
  return ALL_TRACKED_POSITIONS.map(position => {
    const holdingDays = calculateHoldingDays(position.fechaCompra)
    const annualizedReturn = calculateAnnualizedReturn(position.pnlPct, holdingDays)
    return {
      ...position,
      holdingDays,
      annualizedReturn
    }
  })
}

export function formatHoldingPeriod(days: number): string {
  if (days < 30) return `${days}d`
  if (days < 365) return `${Math.floor(days / 30)}m ${days % 30}d`
  const years = Math.floor(days / 365)
  const remainingDays = days % 365
  const months = Math.floor(remainingDays / 30)
  return `${years}y ${months}m`
}

// =============================================================================
// VERIFICATION DATA
// =============================================================================

export const VERIFICATION_DATE = '2026-01-15'
export const DATA_SOURCES = {
  indexa: 'Indexa CSV 14/01/2026 + User confirmation (€180k on 18/02/2022)',
  andbank: 'Cartera con fechas.xlsx + Order confirmations',
  bankinter: 'Cartera con fechas.xlsx + Order confirmations'
}

// Summary stats
export const PORTFOLIO_SUMMARY = {
  indexa: {
    totalCost: INDEXA_TOTAL_COST,
    currentValue: INDEXA_CURRENT_VALUE,
    pnl: INDEXA_CURRENT_VALUE - INDEXA_TOTAL_COST,
    pnlPct: ((INDEXA_CURRENT_VALUE - INDEXA_TOTAL_COST) / INDEXA_TOTAL_COST) * 100,
    purchaseDate: INDEXA_PURCHASE_DATE
  }
}

// =============================================================================
// YTD (Year-to-Date) CALCULATIONS
// =============================================================================

const START_OF_YEAR = new Date('2026-01-01')
const TODAY = new Date(VERIFICATION_DATE)

export type PositionWithYTD = TrackedPosition & {
  ytdPnl: number
  ytdPnlPct: number
  holdingPeriodDays: number
  annualizedReturn: number
}

function calculateYTDMetrics(position: TrackedPosition): {
  ytdPnl: number
  ytdPnlPct: number
  holdingPeriodDays: number
  annualizedReturn: number
} {
  const purchaseDate = new Date(position.fechaCompra)
  const holdingPeriodDays = Math.floor((TODAY.getTime() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24))
  const daysIn2026 = Math.floor((TODAY.getTime() - START_OF_YEAR.getTime()) / (1000 * 60 * 60 * 24))

  let ytdPnl: number
  let ytdPnlPct: number

  // If purchased in 2026, all P&L is YTD
  if (purchaseDate >= START_OF_YEAR) {
    ytdPnl = position.pnl
    ytdPnlPct = position.pnlPct
  } else {
    // For positions before 2026, estimate proportionally
    const totalDays = holdingPeriodDays
    if (totalDays > 0 && daysIn2026 > 0) {
      ytdPnl = position.pnl * (daysIn2026 / totalDays)
      ytdPnlPct = position.totalCost > 0 ? (ytdPnl / position.totalCost) * 100 : 0
    } else {
      ytdPnl = 0
      ytdPnlPct = 0
    }
  }

  // Annualized return
  const annualizedReturn = holdingPeriodDays > 0
    ? position.pnlPct * (365 / holdingPeriodDays)
    : 0

  return {
    ytdPnl,
    ytdPnlPct,
    holdingPeriodDays,
    annualizedReturn
  }
}

// Get all positions with YTD metrics calculated
export function getPositionsWithYTD(): PositionWithYTD[] {
  return ALL_TRACKED_POSITIONS.map(position => {
    const ytdMetrics = calculateYTDMetrics(position)
    return {
      ...position,
      ...ytdMetrics
    }
  })
}

// Global YTD statistics
export function getTotalYTDStats() {
  const positionsWithYTD = getPositionsWithYTD()
  const totalCost = positionsWithYTD.reduce((sum, p) => sum + p.totalCost, 0)
  const totalYTDPnL = positionsWithYTD.reduce((sum, p) => sum + p.ytdPnl, 0)
  const totalYTDPnLPct = totalCost > 0 ? (totalYTDPnL / totalCost) * 100 : 0

  // By broker
  const indexaPositions = positionsWithYTD.filter(p => p.broker === 'Indexa')
  const andbankPositions = positionsWithYTD.filter(p => p.broker === 'Andbank')
  const bankinterPositions = positionsWithYTD.filter(p => p.broker === 'Bankinter')

  const indexaYTDPnL = indexaPositions.reduce((sum, p) => sum + p.ytdPnl, 0)
  const indexaCost = indexaPositions.reduce((sum, p) => sum + p.totalCost, 0)
  const indexaYTDPct = indexaCost > 0 ? (indexaYTDPnL / indexaCost) * 100 : 0

  const andbankYTDPnL = andbankPositions.reduce((sum, p) => sum + p.ytdPnl, 0)
  const andbankCost = andbankPositions.reduce((sum, p) => sum + p.totalCost, 0)
  const andbankYTDPct = andbankCost > 0 ? (andbankYTDPnL / andbankCost) * 100 : 0

  const bankinterYTDPnL = bankinterPositions.reduce((sum, p) => sum + p.ytdPnl, 0)
  const bankinterCost = bankinterPositions.reduce((sum, p) => sum + p.totalCost, 0)
  const bankinterYTDPct = bankinterCost > 0 ? (bankinterYTDPnL / bankinterCost) * 100 : 0

  return {
    totalYTDPnL: totalYTDPnL.toFixed(2),
    totalYTDPnLPct: totalYTDPnLPct.toFixed(2),
    indexaYTDPnL: indexaYTDPnL.toFixed(2),
    indexaYTDPct: indexaYTDPct.toFixed(2),
    andbankYTDPnL: andbankYTDPnL.toFixed(2),
    andbankYTDPct: andbankYTDPct.toFixed(2),
    bankinterYTDPnL: bankinterYTDPnL.toFixed(2),
    bankinterYTDPct: bankinterYTDPct.toFixed(2),
    daysIn2026: Math.floor((TODAY.getTime() - START_OF_YEAR.getTime()) / (1000 * 60 * 60 * 24))
  }
}

// =============================================================================
// CORRECTED YTD & DAILY CALCULATIONS
// These functions provide accurate metrics without relying on external APIs
// =============================================================================

/**
 * Calculate YTD return using correct logic:
 * - Positions bought IN 2026: YTD = currentValue - totalCost (all gain/loss is YTD)
 * - Positions bought BEFORE 2026: YTD = proportional gain based on time in 2026
 */
export function calculateYTDReturn(): {
  ytdReturn: number
  ytdReturnPct: number
  ytdStartValue: number
} {
  const startOf2026 = new Date('2026-01-01')
  const today = new Date()
  const daysIn2026 = Math.max(1, Math.floor((today.getTime() - startOf2026.getTime()) / (1000 * 60 * 60 * 24)))

  let ytdStartValue = 0
  let currentValue = 0

  for (const position of ALL_TRACKED_POSITIONS) {
    const purchaseDate = new Date(position.fechaCompra)
    currentValue += position.currentValue

    if (purchaseDate >= startOf2026) {
      // Bought in 2026: YTD start = purchase cost
      ytdStartValue += position.totalCost
    } else {
      // Bought before 2026: estimate value at start of year
      // Use proportional calculation: startValue = currentValue - (pnl * daysIn2026/totalDays)
      const holdingDays = Math.max(1, Math.floor((today.getTime() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24)))
      const ytdPnlProportion = Math.min(1, daysIn2026 / holdingDays)
      const estimatedYTDGain = position.pnl * ytdPnlProportion
      ytdStartValue += position.currentValue - estimatedYTDGain
    }
  }

  const ytdReturn = currentValue - ytdStartValue
  const ytdReturnPct = ytdStartValue > 0 ? (ytdReturn / ytdStartValue) * 100 : 0

  return { ytdReturn, ytdReturnPct, ytdStartValue }
}

/**
 * Calculate daily return
 * Without reliable historical price data, we return conservative estimates
 */
export function calculateDailyReturn(): {
  dailyReturn: number
  dailyReturnPct: number
  yesterdayValue: number
  hasReliableData: boolean
} {
  const currentValue = ALL_TRACKED_POSITIONS.reduce((sum, p) => sum + p.currentValue, 0)

  // Without reliable historical data, we can't calculate accurate daily returns
  // Return the current value as yesterday's value (0% change) to avoid showing wrong data
  return {
    dailyReturn: 0,
    dailyReturnPct: 0,
    yesterdayValue: currentValue,
    hasReliableData: false
  }
}

/**
 * Validate that calculated metrics are reasonable
 * A diversified portfolio shouldn't lose >20% YTD or >5% daily
 */
export function validateMetrics(metrics: {
  ytdReturnPct: number
  dailyReturnPct: number
}): { valid: boolean; warnings: string[] } {
  const warnings: string[] = []
  const MAX_YTD_LOSS = -20
  const MAX_DAILY_LOSS = -5
  const MAX_YTD_GAIN = 50
  const MAX_DAILY_GAIN = 10

  if (metrics.ytdReturnPct < MAX_YTD_LOSS) {
    warnings.push(`YTD return ${metrics.ytdReturnPct.toFixed(2)}% seems unrealistically low`)
  }
  if (metrics.ytdReturnPct > MAX_YTD_GAIN) {
    warnings.push(`YTD return ${metrics.ytdReturnPct.toFixed(2)}% seems unrealistically high`)
  }
  if (metrics.dailyReturnPct < MAX_DAILY_LOSS) {
    warnings.push(`Daily return ${metrics.dailyReturnPct.toFixed(2)}% seems unrealistically low`)
  }
  if (metrics.dailyReturnPct > MAX_DAILY_GAIN) {
    warnings.push(`Daily return ${metrics.dailyReturnPct.toFixed(2)}% seems unrealistically high`)
  }

  return {
    valid: warnings.length === 0,
    warnings
  }
}
