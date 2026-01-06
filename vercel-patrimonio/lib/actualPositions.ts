// Posiciones actuales verificadas - Salvador Carrillo (Carrillo Sánchez)
// Última actualización: 06 de Enero 2026

export type ActualPosition = {
  broker: 'Indexa' | 'Bankinter' | 'Andbank'
  vehiculo: 'Personal' | 'Sociedad'
  ticker?: string
  nombre: string
  isin?: string
  tipo: 'ETF' | 'Fondo' | 'Acción' | 'Cripto' | 'Liquidez'
  participaciones?: number
  precio?: number
  valor: number
  categoria: 'RV' | 'RF' | 'Liquidez' | 'Cripto'
  fecha_actualizacion: string
}

// ═══════════════════════════════════════════════════════════════════════════
// SALVADOR CARRILLO (CARRILLO SÁNCHEZ) - POSICIONES ACTUALES 06/01/2026
// ═══════════════════════════════════════════════════════════════════════════

export const INDEXA_POSITIONS_SALVA: ActualPosition[] = [
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard US 500 Stk Idx Eur -Ins Plus',
    isin: 'IE00BFPM9V94',
    tipo: 'Fondo',
    participaciones: 109.97,
    precio: 512.36430,
    valor: 56344.70,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard European Stk Idx Eur -Ins Plus',
    isin: 'IE00BFPM9L96',
    tipo: 'Fondo',
    participaciones: 129.72,
    precio: 260.31910,
    valor: 33768.59,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard Eur Gov Bnd Idx -Ins Plus',
    isin: 'IE00BFPM9W02',
    tipo: 'Fondo',
    participaciones: 192.39,
    precio: 114.05220,
    valor: 21942.50,
    categoria: 'RF',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard US Gov Bnd Idx Eur Hdg -Ins Plus',
    isin: 'IE00BF6T7R10',
    tipo: 'Fondo',
    participaciones: 224.42,
    precio: 93.19420,
    valor: 20914.64,
    categoria: 'RF',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard Euro Inv Gr Bnd Idx Eur -Ins Plus',
    isin: 'IE00BFPM9X19',
    tipo: 'Fondo',
    participaciones: 136.81,
    precio: 116.27210,
    valor: 15907.19,
    categoria: 'RF',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard Emrg Mk Stk Idx Eur -Ins Plus',
    isin: 'IE00BFPM9J74',
    tipo: 'Fondo',
    participaciones: 61.99,
    precio: 217.16900,
    valor: 13462.31,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard Global Small Cap Idx Eur -Ins Plus',
    isin: 'IE00BFRTDD83',
    tipo: 'Fondo',
    participaciones: 42.17,
    precio: 300.03670,
    valor: 12652.55,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard US Inv Gr Bnd Idx Eur Hdg -Ins Plus',
    isin: 'IE00BZ04LQ92',
    tipo: 'Fondo',
    participaciones: 113.60,
    precio: 110.01440,
    valor: 12497.64,
    categoria: 'RF',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard Japan Stk Idx Eur -Ins Plus',
    isin: 'IE00BFPM9P35',
    tipo: 'Fondo',
    participaciones: 41.52,
    precio: 266.41660,
    valor: 11061.62,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard Euroz Inf Lk Bnd Idx Eur -Ins Plus',
    isin: 'IE00BGCZ0719',
    tipo: 'Fondo',
    participaciones: 64.37,
    precio: 129.09340,
    valor: 8309.74,
    categoria: 'RF',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'Vanguard Pacific Ex-Japan Stk Idx Eur -Ins Plus',
    isin: 'IE00BGCC5G60',
    tipo: 'Fondo',
    participaciones: 22.28,
    precio: 212.36060,
    valor: 4731.39,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Indexa',
    vehiculo: 'Personal',
    nombre: 'iShares Emrg Mk Gov Bnd Idx Eur - class D',
    isin: 'IE0000J01ZR0',
    tipo: 'Fondo',
    participaciones: 367.89,
    precio: 11.61700,
    valor: 4273.78,
    categoria: 'RF',
    fecha_actualizacion: '2026-01-06'
  }
]

// Posiciones Bankinter actualizadas tras compras 05/01/26
export const BANKINTER_POSITIONS_SALVA: ActualPosition[] = [
  {
    broker: 'Bankinter',
    vehiculo: 'Personal',
    ticker: 'EXXY',
    nombre: 'iShares STOXX Europe 600 Basic Resources',
    isin: 'DE000A0H0728',
    tipo: 'ETF',
    participaciones: 120,
    precio: 27.260,
    valor: 3271.20,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-05'
  },
  {
    broker: 'Bankinter',
    vehiculo: 'Personal',
    ticker: 'ICOM',
    nombre: 'iShares Diversified Commodity Swap',
    isin: 'IE00B6R52036',
    tipo: 'ETF',
    participaciones: 270,
    precio: 34.345,
    valor: 9273.15,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-05'
  },
  {
    broker: 'Bankinter',
    vehiculo: 'Personal',
    ticker: '2B76',
    nombre: 'iShares MSCI Europe Basic Resources',
    isin: 'IE00BKPT2S34',
    tipo: 'ETF',
    participaciones: 2208,
    precio: 4.54,
    valor: 10023.52,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-05'
  },
  {
    broker: 'Bankinter',
    vehiculo: 'Personal',
    ticker: 'NUKL',
    nombre: 'VanEck Uranium and Nuclear Technologies',
    isin: 'IE000M7V94E1',
    tipo: 'ETF',
    participaciones: 100,
    precio: 49.970,
    valor: 4997.00,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-05'
  },
  {
    broker: 'Bankinter',
    vehiculo: 'Personal',
    ticker: 'XRS2',
    nombre: 'iShares Russell 2000 Small Cap',
    isin: 'IE00BJZ2DD79',
    tipo: 'ETF',
    participaciones: 9,
    precio: 320.15,
    valor: 2881.35,
    categoria: 'RV',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Bankinter',
    vehiculo: 'Personal',
    nombre: 'Liquidez disponible',
    tipo: 'Liquidez',
    valor: 11318.00,
    categoria: 'Liquidez',
    fecha_actualizacion: '2026-01-06'
  }
]

// Posiciones Andbank (Sociedad)
export const ANDBANK_POSITIONS_SALVA: ActualPosition[] = [
  {
    broker: 'Andbank',
    vehiculo: 'Personal',
    nombre: 'WF Euro Credit (Remanente)',
    tipo: 'Fondo',
    valor: 174000, // Aproximado: €291k RF - €117k vendido
    categoria: 'RF',
    fecha_actualizacion: '2026-01-06'
  },
  {
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    nombre: 'Liquidez disponible (post ventas Fase 0)',
    tipo: 'Liquidez',
    valor: 183187.67,
    categoria: 'Liquidez',
    fecha_actualizacion: '2026-01-06'
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// RESUMEN CONSOLIDADO SALVADOR CARRILLO
// ═══════════════════════════════════════════════════════════════════════════

export const RESUMEN_SALVA = {
  fecha_actualizacion: '2026-01-06',
  total_indexa: 215866.65,
  total_bankinter: 41764.22, // Posiciones + liquidez
  total_andbank: 357187.67, // WF remanente + liquidez
  total_cripto: 97321, // Bitcoin + Ethereum con pérdidas
  total_oro: 36409, // Oro físico
  TOTAL_PATRIMONIO: 748548.54,

  distribucion: {
    RV_indexa: 131020.76, // 60.7% de Indexa
    RV_bankinter: 30446.22, // ETFs comprados
    RV_total: 161466.98,

    RF_indexa: 84845.89, // 39.3% de Indexa
    RF_andbank: 174000, // WF remanente
    RF_total: 258845.89,

    Liquidez_total: 194505.67, // Bankinter €11k + Andbank €183k

    Oro: 36409,
    Cripto: 97321
  }
}

// Funciones auxiliares
export function getTotalByBroker(positions: ActualPosition[]): number {
  return positions.reduce((sum, pos) => sum + pos.valor, 0)
}

export function getTotalByCategoria(positions: ActualPosition[], categoria: string): number {
  return positions
    .filter(pos => pos.categoria === categoria)
    .reduce((sum, pos) => sum + pos.valor, 0)
}

export function getAllPositionsSalva(): ActualPosition[] {
  return [
    ...INDEXA_POSITIONS_SALVA,
    ...BANKINTER_POSITIONS_SALVA,
    ...ANDBANK_POSITIONS_SALVA
  ]
}
