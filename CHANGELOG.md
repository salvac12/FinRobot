# CHANGELOG - FinRobot Patrimonio Familiar

Historial completo de cambios y funcionalidades implementadas en el sistema FinRobot para gestión patrimonial familiar.

---

## [2.1.0] - 11 Enero 2026

### Integración OpenBB para Precios en Vivo
- **Nuevo:** Servidor de precios Python con FastAPI (`mi_patrimonio/price_server.py`)
- **Nuevo:** Integración con OpenBB para datos de mercado en tiempo real
- **Nuevo:** Mapeo completo de tickers (Indexa, Bankinter, ETFs, Cripto)
- **Nuevo:** API REST documentada en `http://localhost:8000/docs`
- **Nuevo:** Script `start_services.sh` para iniciar todos los servicios
- **Mejorado:** Hook `useLivePrices` con detección de servidor y fallback
- **Mejorado:** UI muestra estado de conexión OpenBB
- **Mejorado:** Auto-refresh cada 5 minutos
- **Mejorado:** Tipo de cambio EUR/USD en tiempo real

### Endpoints del Servidor de Precios
- `GET /api/prices?tickers=VUSA,BTC,ETH` - Precios múltiples
- `GET /api/price/{ticker}` - Precio individual
- `GET /api/exchange-rate` - Tipo de cambio EUR/USD
- `GET /api/market-summary` - Resumen de mercado
- `GET /api/tickers` - Lista de tickers soportados

### Documentación de Despliegue
- **Nuevo:** `SETUP_OPENBB_IMAC.md` - Guía completa para configurar OpenBB en iMac con Cloudflare Tunnel

---

## [2.0.0] - Enero 2026

### Sistema de Precios en Vivo (Base)
**Commit:** `4b52e34` - Add live price updates system with real-time data

- Hook `useLivePrices.ts` para actualización automática de precios
- Integración con APIs de mercado en tiempo real
- Cache inteligente para evitar llamadas excesivas
- Actualización automática cada 5 minutos

### Sistema de Tracking Automatizado
**Commit:** `fea58c5` - Add complete automated portfolio tracking system

- Sistema de snapshots diarios del portfolio
- Endpoint `/api/snapshot` para capturar estado
- Persistencia en Vercel KV
- Tracking de cambios de valor por posición

### Sistema de Rendimiento Histórico
**Commit:** `f02292c` - Add Complete Performance Tracking System with Historical Data

- Componente `PerformanceTrackerEnhanced.tsx`
- Gráficos históricos con Recharts
- Métricas de rendimiento (TWR, MWR)
- Comparación vs benchmarks (S&P 500, MSCI World)
- Almacenamiento de datos históricos

### Portfolio Data Setup
**Commit:** `28fac37` - Add Portfolio Data Setup system and Performance Tracking

- Componente `PortfolioDataSetup.tsx` para configuración inicial
- Sistema de posiciones actuales auditadas (`actualPositions.ts`)
- Tracking de portfolios (`portfolioTracking.ts`)
- Planes de inversión (`portfolioPlans.ts`)

### Fixes de Despliegue Vercel
- `b7fd72c` - Fix OpenAI lazy initialization para build de Vercel
- `b963c1c` - Fix TypeScript error en save-conversation API
- `e025c7f` - Remove OpenAI API key secret reference para deployment inicial

---

## [1.5.0] - Diciembre 2025 - Enero 2026

### Dashboard Web Next.js
**Directorio:** `vercel-patrimonio/`

- Aplicación Next.js 14 con App Router
- Dashboard interactivo con gráficos Recharts
- Panel de chat con GPT-4o integrado
- Sistema de guardado de conversaciones
- Soporte multi-portfolio (Salva + Mamá)
- Componentes:
  - `Dashboard.tsx` - Vista principal
  - `DashboardMulti.tsx` - Multi-portfolio
  - `ChatPanel.tsx` - Chat IA
  - `HistoricalCharts.tsx` - Gráficos históricos
  - `InvestmentPlan.tsx` - Plan de inversión

### API Routes Implementadas
- `/api/chat` - Chat con contexto de cartera
- `/api/save-conversation` - Persistencia de chats
- `/api/prices` - Actualización de precios
- `/api/snapshot` - Snapshots de portfolio
- `/api/cron` - Tareas programadas
- `/api/notifications` - Sistema de alertas

### Documentación Creada
- `START_HERE.md` - Guía de inicio rápido
- `INSTALL.md` - Instalación detallada
- `RESUMEN_COMPLETO.md` - Funcionalidades
- `ANALISIS_DASHBOARD_RENTABILIDAD.md` - Análisis del dashboard
- `INSTRUCCIONES_GOOGLE_SHEETS.md` - Integración con Sheets

---

## [1.0.0] - Noviembre - Diciembre 2025

### Dashboard Streamlit Local
**Directorio:** `mi_patrimonio/`

- Dashboard multi-pestaña con Streamlit
- Gestión de dos portfolios familiares:
  - **Carrillo Sánchez (Salva)** - Perfil Agresivo
  - **Carrillo Bardo (Mamá)** - Perfil Moderado
- Archivos principales:
  - `app_familia.py` - Dashboard principal
  - `config_portfolios.py` - Configuración de carteras
  - `risk_analyzer.py` - Análisis de riesgo
  - `multi_portfolio_analyzer.py` - Análisis consolidado

### Integración OpenBB
**Archivo:** `data_provider.py`

- Proveedor de datos de mercado centralizado
- Funcionalidades:
  - `obtener_cotizacion()` - Precios en tiempo real
  - `obtener_historico()` - Datos históricos
  - `obtener_tipo_cambio()` - EUR/USD
  - `obtener_info_mercado()` - Índices principales
- Cache de 5 minutos para optimizar llamadas
- Fallback a Yahoo Finance

### Análisis de Riesgo
**Archivo:** `risk_analyzer.py`

- Métricas implementadas:
  - Sharpe Ratio
  - Volatilidad anualizada
  - Value at Risk (VaR)
  - Maximum Drawdown
  - Beta vs benchmark
- Alertas automáticas de desviación

### Base de Datos SQLite
- `patrimonio_carrillo_sanchez.db` - Datos Salva
- `patrimonio_carrillo_bardo.db` - Datos Mamá
- `patrimonio_historico.db` - Históricos consolidados

### Scripts de Análisis
- `consultar_mercados_ayer.py` - Análisis diario de mercado
- `analizar_rebalanceo*.py` - Generadores de planes
- `analisis_fiscal_sociedad_personal.md` - Optimización fiscal

---

## [0.5.0] - Fork Inicial

### Base: FinRobot Open Source
**Origen:** AI4Finance-Foundation/FinRobot

- Fork del proyecto original de agentes IA financieros
- Commit inicial: `06f9e3b`

### Componentes Heredados

#### Librería Core (`finrobot/`)
- **agents/** - Agentes IA pre-configurados:
  - Market_Analyst
  - Financial_Analyst
  - Data_Analyst
  - Software_Developer
  - Statistician
  - + 5 más
- **data_source/** - Proveedores de datos:
  - FinnHub (noticias, perfiles)
  - Yahoo Finance (precios históricos)
  - SEC (documentos 10-K, 10-Q)
  - FMP (Financial Modeling Prep)
  - Reddit (sentimiento)
- **functional/** - Herramientas:
  - analyzer.py (ratios financieros)
  - quantitative.py (backtesting)
  - charting.py (visualización)
  - reportlab.py (generación PDF)
  - rag.py (búsqueda en documentos)

#### Tutoriales
- `tutorials_beginner/` - Introductorios
- `tutorials_advanced/` - Avanzados
- Demos de earnings calls, reportes anuales, backtesting

---

## Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────┐
│                  FUENTES DE DATOS                       │
│  FinnHub │ YFinance │ OpenBB │ SEC │ FMP │ Reddit      │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│              DATA PROVIDER LAYER                        │
│  data_provider.py (OpenBB) │ yfinance_utils.py         │
│  finnhub_utils.py │ sec_utils.py │ fmp_utils.py        │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                 AGENTS LAYER                            │
│  Market_Analyst │ Financial_Analyst │ Data_Analyst     │
│  (AutoGen + GPT-4o orchestration)                      │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│              APPLICATION LAYER                          │
│                                                         │
│  ┌─────────────────┐  ┌──────────────────────────────┐ │
│  │ mi_patrimonio/  │  │ vercel-patrimonio/           │ │
│  │ (Streamlit)     │  │ (Next.js 14)                 │ │
│  │ - Dashboard     │  │ - Dashboard web              │ │
│  │ - Risk Analysis │  │ - Chat IA                    │ │
│  │ - Local DB      │  │ - Performance Tracking       │ │
│  └─────────────────┘  └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## Tecnologías Utilizadas

### Backend Python
| Paquete | Versión | Uso |
|---------|---------|-----|
| pyautogen | >=0.2.19 | Orquestación de agentes |
| openbb | >=4.0.0 | Datos de mercado |
| openai | >=4.24.1 | API GPT-4o |
| streamlit | - | Dashboard local |
| pandas, numpy | - | Análisis de datos |
| yfinance | - | Datos Yahoo Finance |
| finnhub-python | - | API FinnHub |

### Frontend TypeScript
| Paquete | Versión | Uso |
|---------|---------|-----|
| next | 14.0.4 | Framework React SSR |
| react | 18.2.0 | UI Library |
| recharts | 2.10.3 | Gráficos interactivos |
| tailwindcss | 3.4.0 | Estilos CSS |
| @vercel/kv | 1.0.1 | Redis cache |

---

## Estadísticas del Proyecto

| Métrica | Valor |
|---------|-------|
| Total de commits | 293 |
| Archivos Python | ~100+ |
| Archivos TypeScript | ~30+ |
| Líneas de código (core) | ~6,000+ |
| Tamaño total | ~506 MB |

---

## Próximas Funcionalidades (Roadmap)

### En Desarrollo
- [ ] Conexión directa con APIs de Andbank/Bankinter
- [ ] Notificaciones push de rebalanceo
- [ ] Análisis técnico con indicadores
- [ ] Comparativa automatizada con benchmarks

### Planificado
- [ ] Autenticación con NextAuth.js
- [ ] Telegram Bot para alertas
- [ ] Importación automática desde CSV
- [ ] Reportes PDF automatizados

---

## Mantenimiento

**Última actualización:** 11 Enero 2026
**Versión actual:** 2.0.0
**Mantenido por:** FinRobot AI + Usuario

---

## Referencias

- [FinRobot Original](https://github.com/AI4Finance-Foundation/FinRobot)
- [OpenBB Documentation](https://docs.openbb.co/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel KV](https://vercel.com/docs/storage/vercel-kv)
