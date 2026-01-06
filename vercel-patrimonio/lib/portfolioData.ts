// Datos de los patrimonios de la familia Carrillo-Bardo

export type Portfolio = {
  id: string
  nombre: string
  titular: string
  valor_total: number
  pnl: number
  pnl_pct: number
  posiciones_count: number
  necesita_rebalanceo: boolean
  distribucion: {
    renta_variable: { actual: number; objetivo: number; valor: number }
    renta_fija: { actual: number; objetivo: number; valor: number }
    oro?: { actual: number; objetivo: number; valor: number }
    liquidez?: { actual: number; objetivo: number; valor: number }
  }
  estructura_fiscal: {
    sociedad_pct: number
    personal_pct: number
    broker_sociedad?: string
    broker_personal?: string
  }
  perfil: {
    edad: number
    horizonte_anos: number
    tolerancia_riesgo: 'conservador' | 'moderado' | 'agresivo' | 'muy_agresivo'
  }
}

// Portfolio Salva (Carrillo Sánchez / Carrillo Bardo - Mismo titular)
// Actualizado: 06/01/2026 con Indexa Capital + Bankinter + Andbank
export const PORTFOLIO_SALVA: Portfolio = {
  id: 'carrillo_salva',
  nombre: 'Carrillo Sánchez',
  titular: 'Salvador Carrillo Bardo (Salva)',
  valor_total: 748549, // Actualizado con posiciones reales verificadas
  pnl: 45320, // P&L estimado (pendiente recálculo con costes reales)
  pnl_pct: 6.4, // Actualizado
  posiciones_count: 18, // Indexa 12 + Bankinter 5 + Andbank 1
  necesita_rebalanceo: true, // 21.6% RV vs 60% objetivo - CRÍTICO
  distribucion: {
    renta_variable: {
      actual: 21.6, // RV muy baja tras ventas
      objetivo: 60,
      valor: 161467 // Indexa €131k + Bankinter €30k
    },
    renta_fija: {
      actual: 34.6,
      objetivo: 30,
      valor: 258846 // Indexa €85k + Andbank WF €174k
    },
    oro: {
      actual: 4.9,
      objetivo: 5,
      valor: 36409
    },
    liquidez: {
      actual: 26.0, // ALTA liquidez disponible para inversión
      objetivo: 5,
      valor: 194506 // Bankinter €11k + Andbank €183k
    },
  },
  estructura_fiscal: {
    sociedad_pct: 70,
    personal_pct: 30,
    broker_sociedad: 'Andbank',
    broker_personal: 'Bankinter + Indexa'
  },
  perfil: {
    edad: 52, // Según FinRobot report 2026
    horizonte_anos: 15,
    tolerancia_riesgo: 'agresivo'
  }
}

// Portfolio Carrillo Bardo (Mamá) - DATOS REALES
export const PORTFOLIO_MADRE: Portfolio = {
  id: 'carrillo_madre',
  nombre: 'Carrillo Bardo',
  titular: 'Carrillo Bardo (Mamá)',
  valor_total: 2266410, // €2.27M (dato real desde config_portfolios.py)
  pnl: 621040, // P&L estimado basado en costes reales
  pnl_pct: 37.7, // Rentabilidad acumulada
  posiciones_count: 12, // Post-ventas Andbank
  necesita_rebalanceo: true, // Liquidez €704k para invertir según plan
  distribucion: {
    renta_variable: { actual: 48, objetivo: 55, valor: 1087846 },
    renta_fija: { actual: 31, objetivo: 30, valor: 702526 },
    oro: { actual: 0, objetivo: 3, valor: 0 },
    liquidez: { actual: 16, objetivo: 7, valor: 369110 }, // Incluye cripto + efectivo
  },
  estructura_fiscal: {
    sociedad_pct: 0,
    personal_pct: 100,
    broker_personal: 'Andbank/Indexa/Cartesio'
  },
  perfil: {
    edad: 75, // Edad real según config
    horizonte_anos: 10,
    tolerancia_riesgo: 'moderado' // Media-alta según config
  }
}

// Portfolio Consolidado (Familia Carrillo-Bardo)
export const PORTFOLIO_CONSOLIDADO: Portfolio = {
  id: 'carrillo_familia',
  nombre: 'Familia Carrillo-Bardo',
  titular: 'Patrimonio Consolidado',
  valor_total: PORTFOLIO_SALVA.valor_total + PORTFOLIO_MADRE.valor_total,
  pnl: PORTFOLIO_SALVA.pnl + PORTFOLIO_MADRE.pnl,
  pnl_pct: ((PORTFOLIO_SALVA.pnl + PORTFOLIO_MADRE.pnl) / (PORTFOLIO_SALVA.valor_total + PORTFOLIO_MADRE.valor_total)) * 100,
  posiciones_count: PORTFOLIO_SALVA.posiciones_count + PORTFOLIO_MADRE.posiciones_count,
  necesita_rebalanceo: PORTFOLIO_SALVA.necesita_rebalanceo || PORTFOLIO_MADRE.necesita_rebalanceo,
  distribucion: {
    renta_variable: {
      actual: ((PORTFOLIO_SALVA.distribucion.renta_variable.valor + PORTFOLIO_MADRE.distribucion.renta_variable.valor) / (PORTFOLIO_SALVA.valor_total + PORTFOLIO_MADRE.valor_total)) * 100,
      objetivo: 60,
      valor: PORTFOLIO_SALVA.distribucion.renta_variable.valor + PORTFOLIO_MADRE.distribucion.renta_variable.valor
    },
    renta_fija: {
      actual: ((PORTFOLIO_SALVA.distribucion.renta_fija.valor + PORTFOLIO_MADRE.distribucion.renta_fija.valor) / (PORTFOLIO_SALVA.valor_total + PORTFOLIO_MADRE.valor_total)) * 100,
      objetivo: 35,
      valor: PORTFOLIO_SALVA.distribucion.renta_fija.valor + PORTFOLIO_MADRE.distribucion.renta_fija.valor
    },
    liquidez: {
      actual: (((PORTFOLIO_MADRE.distribucion.liquidez?.valor || 0)) / (PORTFOLIO_SALVA.valor_total + PORTFOLIO_MADRE.valor_total)) * 100,
      objetivo: 5,
      valor: PORTFOLIO_MADRE.distribucion.liquidez?.valor || 0
    }
  },
  estructura_fiscal: {
    sociedad_pct: (PORTFOLIO_SALVA.valor_total * PORTFOLIO_SALVA.estructura_fiscal.sociedad_pct / 100) / (PORTFOLIO_SALVA.valor_total + PORTFOLIO_MADRE.valor_total) * 100,
    personal_pct: ((PORTFOLIO_SALVA.valor_total * PORTFOLIO_SALVA.estructura_fiscal.personal_pct / 100) + PORTFOLIO_MADRE.valor_total) / (PORTFOLIO_SALVA.valor_total + PORTFOLIO_MADRE.valor_total) * 100,
  },
  perfil: {
    edad: 0, // No aplica para consolidado
    horizonte_anos: 0,
    tolerancia_riesgo: 'moderado'
  }
}

export const ALL_PORTFOLIOS = {
  salva: PORTFOLIO_SALVA,
  madre: PORTFOLIO_MADRE,
  consolidado: PORTFOLIO_CONSOLIDADO
}

export type PortfolioId = keyof typeof ALL_PORTFOLIOS
