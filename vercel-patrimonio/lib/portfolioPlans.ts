// Planes de inversión detallados para cada patrimonio

export type Operation = {
  fecha: string
  fase: string
  ticker: string
  nombre: string
  isin?: string
  tipo: 'ETF' | 'Acción' | 'Fondo' | 'Monetario'
  importe: number
  categoria: 'RV' | 'RF' | 'Liquidez'
  broker: 'Andbank' | 'Bankinter'
  vehiculo: 'Sociedad' | 'Personal'
  estado: 'Ejecutado' | 'Planificado' | 'Pendiente'
  notas?: string
}

// ══════════════════════════════════════════════════════════════════════════
// PLAN SALVA (Salvador Carrillo Bardo)
// ══════════════════════════════════════════════════════════════════════════

export const VENTAS_SALVA: Operation[] = [
  {
    fecha: '2026-01-05',
    fase: 'Fase 1',
    ticker: 'XRS2',
    nombre: 'iShares Russell 2000 Small Cap (Venta Parcial)',
    isin: 'IE00BJZ2DD79',
    tipo: 'ETF',
    importe: -8323.90, // 26 títulos vendidos @ ~€320.15
    categoria: 'RV',
    broker: 'Bankinter',
    vehiculo: 'Personal',
    estado: 'Ejecutado',
    notas: '26 títulos vendidos - Quedan 9 títulos (€2,881) por vender'
  },
  {
    fecha: '2025-12-27',
    fase: 'Fase 0',
    ticker: 'ITA',
    nombre: 'VanEck Defense ETF',
    tipo: 'ETF',
    importe: -13125,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Ejecutado',
    notas: 'Rotación a ETF más eficiente'
  },
  {
    fecha: '2025-12-27',
    fase: 'Fase 0',
    ticker: 'IWM',
    nombre: 'Russell 2000 Small Cap',
    tipo: 'ETF',
    importe: -11135,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Ejecutado',
    notas: 'Concentración en Large Caps'
  },
  {
    fecha: '2025-12-27',
    fase: 'Fase 0',
    ticker: 'BOTZ',
    nombre: 'AI & Big Data ETF',
    tipo: 'ETF',
    importe: -21043,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Ejecutado',
    notas: 'Rotación a Semiconductores'
  },
  {
    fecha: '2025-12-27',
    fase: 'Fase 0',
    ticker: 'INDA',
    nombre: 'MSCI India ETF',
    tipo: 'ETF',
    importe: -8962,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Ejecutado',
    notas: 'Cambio a fondo gestionado'
  },
  {
    fecha: '2025-12-27',
    fase: 'Fase 0',
    ticker: 'WF',
    nombre: 'WF Euro Credit (Venta Parcial)',
    tipo: 'Fondo',
    importe: -117000,
    categoria: 'RF',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Ejecutado',
    notas: 'Reducir exceso de RF'
  }
]

export const COMPRAS_SALVA: Operation[] = [
  // FASE 1 - ENERO 2026 (Bankinter - Ejecutadas 05/01/26)
  {
    fecha: '2026-01-05',
    fase: 'Fase 1',
    ticker: 'EXXY',
    nombre: 'iShares STOXX Europe 600 Basic Resources',
    isin: 'DE000A0H0728',
    tipo: 'ETF',
    importe: 3271.20,
    categoria: 'RV',
    broker: 'Bankinter',
    vehiculo: 'Personal',
    estado: 'Ejecutado',
    notas: '120 títulos @ €27.260'
  },
  {
    fecha: '2026-01-05',
    fase: 'Fase 1',
    ticker: 'ICOM',
    nombre: 'iShares Diversified Commodity Swap',
    isin: 'IE00B6R52036',
    tipo: 'ETF',
    importe: 9273.15,
    categoria: 'RV',
    broker: 'Bankinter',
    vehiculo: 'Personal',
    estado: 'Ejecutado',
    notas: '270 títulos @ €34.345'
  },
  {
    fecha: '2026-01-05',
    fase: 'Fase 1',
    ticker: '2B76',
    nombre: 'iShares MSCI Europe Basic Resources',
    isin: 'IE00BKPT2S34',
    tipo: 'ETF',
    importe: 10023.52,
    categoria: 'RV',
    broker: 'Bankinter',
    vehiculo: 'Personal',
    estado: 'Ejecutado',
    notas: '2,208 títulos @ €4.54'
  },
  {
    fecha: '2026-01-05',
    fase: 'Fase 1',
    ticker: 'NUKL',
    nombre: 'VanEck Uranium and Nuclear Technologies',
    isin: 'IE000M7V94E1',
    tipo: 'ETF',
    importe: 4997.00,
    categoria: 'RV',
    broker: 'Bankinter',
    vehiculo: 'Personal',
    estado: 'Ejecutado',
    notas: '100 títulos @ €49.970'
  },

  // FASE 1 - ENERO 2026 (Andbank - Pendiente liquidación WF 09-10/01)
  {
    fecha: '2026-01-10',
    fase: 'Fase 1',
    ticker: 'VUAA',
    nombre: 'Vanguard U.S. 500 Stock Index',
    isin: 'IE0032126645',
    tipo: 'ETF',
    importe: 150000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Planificado',
    notas: 'Core holding S&P 500 - TER 0.07%'
  },
  {
    fecha: '2026-01-10',
    fase: 'Fase 1',
    ticker: 'PIMCO',
    nombre: 'PIMCO GIS Income (EUR Hedged)',
    isin: 'IE00B7T0RW68',
    tipo: 'Fondo',
    importe: 17000,
    categoria: 'RF',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Yield ~5.5% - RF activa global'
  },

  // FASE 2 - FEBRERO 2026
  {
    fecha: '2026-02-15',
    fase: 'Fase 2',
    ticker: 'NUKL',
    nombre: 'VanEck Uranium (Ampliar)',
    isin: 'IE000M7V94E1',
    tipo: 'ETF',
    importe: 4093,
    categoria: 'RV',
    broker: 'Bankinter',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Completar entrada gradual (50% restante)'
  },
  {
    fecha: '2026-02-15',
    fase: 'Fase 2',
    ticker: 'IYH',
    nombre: 'iShares Health Care',
    isin: 'IE00B43HR379',
    tipo: 'ETF',
    importe: 25000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Planificado',
    notas: 'Sector defensivo healthcare'
  },
  {
    fecha: '2026-02-15',
    fase: 'Fase 2',
    ticker: 'FIDELITY_IND',
    nombre: 'Fidelity India Focus',
    isin: 'LU0224505701',
    tipo: 'Fondo',
    importe: 25000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Planificado',
    notas: 'Diversificación geográfica India'
  },

  // FASE 3-4 - MARZO-ABRIL 2026
  {
    fecha: '2026-03-15',
    fase: 'Fase 3',
    ticker: 'NVDA',
    nombre: 'NVIDIA',
    isin: 'US67066G1040',
    tipo: 'Acción',
    importe: 15000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Planificado',
    notas: 'Líder IA - Retención USA 15%'
  },
  {
    fecha: '2026-03-15',
    fase: 'Fase 3',
    ticker: 'GEV',
    nombre: 'GE Vernova',
    isin: 'US3637431024',
    tipo: 'Acción',
    importe: 15000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Planificado',
    notas: 'Infraestructura energética - Retención USA 15%'
  },
  {
    fecha: '2026-04-15',
    fase: 'Fase 4',
    ticker: 'DFEN',
    nombre: 'VanEck Defense',
    isin: 'IE000YLUUM81',
    tipo: 'ETF',
    importe: 15000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Sociedad',
    estado: 'Planificado',
    notas: 'Geopolítica europea - Consolidación sector defensa'
  }
]

// ══════════════════════════════════════════════════════════════════════════
// PLAN CARRILLO BARDO (MAMÁ) - PLAN ESTRATÉGICO 2026 REAL
// ══════════════════════════════════════════════════════════════════════════

export const COMPRAS_MADRE: Operation[] = [
  // FASE 1 (10-15 Enero) - BLOQUE CORE CONSERVADOR (€528k)
  {
    fecha: '2026-01-12',
    fase: 'Fase 1',
    ticker: 'VUAA',
    nombre: 'Vanguard U.S. 500',
    isin: 'IE0032126645',
    tipo: 'ETF',
    importe: 200000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Crecimiento estable - Core holding'
  },
  {
    fecha: '2026-01-12',
    fase: 'Fase 1',
    ticker: 'IYH',
    nombre: 'iShares Health Care',
    isin: 'IE00B43HR379',
    tipo: 'ETF',
    importe: 100000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Base salud diversificada'
  },
  {
    fecha: '2026-01-12',
    fase: 'Fase 1',
    ticker: 'MONETARIO',
    nombre: 'Fondo Monetario',
    tipo: 'Monetario',
    importe: 160000,
    categoria: 'Liquidez',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Reserva de seguridad/Liquidez'
  },
  {
    fecha: '2026-01-12',
    fase: 'Fase 1',
    ticker: 'PGLD',
    nombre: 'Amundi Physical Gold',
    isin: 'FR0013416716',
    tipo: 'ETF',
    importe: 68000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Cobertura obligatoria vs Cripto'
  },

  // FASE 2 (20-25 Enero) - BLOQUE ALPHA CONTROLADO (€176k)
  {
    fecha: '2026-01-22',
    fase: 'Fase 2',
    ticker: 'RHHBY',
    nombre: 'Roche',
    tipo: 'Acción',
    importe: 40000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Gigante suizo, dividendo, retador GLP-1'
  },
  {
    fecha: '2026-01-22',
    fase: 'Fase 2',
    ticker: 'LLY',
    nombre: 'Eli Lilly',
    tipo: 'Acción',
    importe: 40000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Líder GLP-1 con seguridad Big Pharma'
  },
  {
    fecha: '2026-01-22',
    fase: 'Fase 2',
    ticker: 'IUUS',
    nombre: 'iShares Utilities',
    isin: 'IE00B4KBBD01',
    tipo: 'ETF',
    importe: 50000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Rentas estables + Exposición Nuclear'
  },

  // FASE 3 (Febrero) - COMPLETAR ALPHA
  {
    fecha: '2026-02-15',
    fase: 'Fase 3',
    ticker: 'NUKL',
    nombre: 'VanEck Uranium',
    isin: 'IE000M7V94E1',
    tipo: 'ETF',
    importe: 25000,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Energía Nuclear (Commodity)'
  },
  {
    fecha: '2026-02-15',
    fase: 'Fase 3',
    ticker: 'DFEN',
    nombre: 'VanEck Defense',
    isin: 'IE000YLXCCY3',
    tipo: 'ETF',
    importe: 21156,
    categoria: 'RV',
    broker: 'Andbank',
    vehiculo: 'Personal',
    estado: 'Planificado',
    notas: 'Seguridad global'
  }
]

// ══════════════════════════════════════════════════════════════════════════
// CONSOLIDADO
// ══════════════════════════════════════════════════════════════════════════

export const ALL_OPERATIONS = {
  salva: {
    ventas: VENTAS_SALVA,
    compras: COMPRAS_SALVA
  },
  madre: {
    ventas: [],
    compras: COMPRAS_MADRE
  }
}

// Funciones auxiliares
export function getTotalInversion(operations: Operation[]): number {
  return operations.reduce((sum, op) => sum + op.importe, 0)
}

export function getOperationsByFase(operations: Operation[]): Record<string, Operation[]> {
  return operations.reduce((acc, op) => {
    const fase = op.fase
    if (!acc[fase]) acc[fase] = []
    acc[fase].push(op)
    return acc
  }, {} as Record<string, Operation[]>)
}

export function getOperationsByBroker(operations: Operation[]): Record<string, Operation[]> {
  return operations.reduce((acc, op) => {
    const broker = op.broker
    if (!acc[broker]) acc[broker] = []
    acc[broker].push(op)
    return acc
  }, {} as Record<string, Operation[]>)
}
