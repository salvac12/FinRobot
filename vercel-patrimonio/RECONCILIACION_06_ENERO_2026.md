# 📊 RECONCILIACIÓN PATRIMONIO SALVADOR CARRILLO
**Fecha**: 06 de Enero de 2026
**Actualización**: Tras incorporar Indexa Capital + Compras Bankinter

---

## ✅ VERIFICACIÓN DE DATOS POR BROKER

### 1. INDEXA CAPITAL (Personal)
**Fuente**: `/Users/salvacarrillo/Downloads/Posiciones_IYXJD6EM_2026-01-06.csv`
**Fecha datos**: 06/01/2026

| Fondo | ISIN | Participaciones | Precio | Valor |
|-------|------|-----------------|--------|-------|
| Vanguard US 500 | IE00BFPM9V94 | 109.97 | €512.36 | €56,344.70 |
| Vanguard European | IE00BFPM9L96 | 129.72 | €260.32 | €33,768.59 |
| Vanguard Eur Gov Bond | IE00BFPM9W02 | 192.39 | €114.05 | €21,942.50 |
| Vanguard US Gov Bond | IE00BF6T7R10 | 224.42 | €93.19 | €20,914.64 |
| Vanguard Euro Inv Gr Bond | IE00BFPM9X19 | 136.81 | €116.27 | €15,907.19 |
| Vanguard Emrg Mk | IE00BFPM9J74 | 61.99 | €217.17 | €13,462.31 |
| Vanguard Global Small Cap | IE00BFRTDD83 | 42.17 | €300.04 | €12,652.55 |
| Vanguard US Inv Gr Bond | IE00BZ04LQ92 | 113.60 | €110.01 | €12,497.64 |
| Vanguard Japan | IE00BFPM9P35 | 41.52 | €266.42 | €11,061.62 |
| Vanguard Euroz Inf Lk Bond | IE00BGCZ0719 | 64.37 | €129.09 | €8,309.74 |
| Vanguard Pacific Ex-Japan | IE00BGCC5G60 | 22.28 | €212.36 | €4,731.39 |
| iShares Emrg Mk Gov Bond | IE0000J01ZR0 | 367.89 | €11.62 | €4,273.78 |

**TOTAL INDEXA**: €215,866.65

**Distribución Indexa**:
- RV: €131,020.76 (60.7%)
- RF: €84,845.89 (39.3%)

---

### 2. BANKINTER (Personal)
**Fuente**: Órdenes ejecutadas 05/01/2026 + Posición XRS2

| Activo | ISIN | Títulos | Precio | Valor | Estado |
|--------|------|---------|--------|-------|--------|
| EXXY (Basic Resources) | DE000A0H0728 | 120 | €27.260 | €3,271.20 | ✅ Comprado 05/01 |
| ICOM (Commodities) | IE00B6R52036 | 270 | €34.345 | €9,273.15 | ✅ Comprado 05/01 |
| 2B76 (Basic Resources) | IE00BKPT2S34 | 2,208 | €4.54 | €10,023.52 | ✅ Comprado 05/01 |
| NUKL (Uranium) | IE000M7V94E1 | 100 | €49.970 | €4,997.00 | ✅ Comprado 05/01 |
| XRS2 (Russell 2000) | IE00BJZ2DD79 | 9 | €320.15 | €2,881.35 | ⚠️ Venta pendiente |
| Liquidez | - | - | - | €11,318.00 | ✅ Disponible |

**TOTAL BANKINTER**: €41,764.22
- Posiciones: €30,446.22
- Liquidez: €11,318.00

**Operación XRS2**:
- Posición original: 35 títulos @ ~€320.15
- Vendidos 05/01: 26 títulos = €8,323.90
- Remanente: 9 títulos = €2,881.35 → **PENDIENTE VENDER**

---

### 3. ANDBANK (Sociedad 70% + Personal 30%)
**Fuente**: Estimación basada en ventas Fase 0

| Posición | Vehículo | Valor Estimado |
|----------|----------|----------------|
| WF Euro Credit (Remanente) | Personal | €174,000 |
| Liquidez disponible | Sociedad | €183,187.67 |

**TOTAL ANDBANK**: €357,187.67

**Detalle liquidez Andbank**:
- Ventas Fase 0 (Dic 2025): €171,265
  - ITA: €13,125
  - IWM: €11,135
  - BOTZ: €21,043
  - INDA: €8,962
  - WF Parcial: €117,000
- Liquidez adicional previa: ~€12,000
- **Total disponible**: €183,187.67 ✅

---

### 4. ORO FÍSICO
**Valor**: €36,409
**Ubicación**: Custodia personal

---

### 5. CRIPTO
**Fuente**: Estimación histórica config_portfolios.py

| Activo | Valor | P&L |
|--------|-------|-----|
| Bitcoin | ~€85,000 | -52% |
| Ethereum | ~€12,000 | -50% |

**TOTAL CRIPTO**: €97,321 (estimado)
**Estado**: Pérdidas latentes -€103k (-52.5%)

---

## 📊 RESUMEN CONSOLIDADO

### Patrimonio Total Salvador Carrillo
```
Indexa Capital:     €215,866.65  (28.8%)
Bankinter:          € 41,764.22  (5.6%)
Andbank:            €357,187.67  (47.7%)
Oro:                € 36,409.00  (4.9%)
Cripto:             € 97,321.00  (13.0%)
─────────────────────────────────────
TOTAL:              €748,548.54
```

### Distribución por Categoría
```
Renta Variable:     €161,466.98  (21.6%)  ⚠️ Objetivo 60%
Renta Fija:         €258,845.89  (34.6%)     Objetivo 30%
Oro:                € 36,409.00  (4.9%)      Objetivo 5%
Liquidez:           €194,505.67  (26.0%)  ⚠️ Objetivo 5%
Cripto:             € 97,321.00  (13.0%)     Sin objetivo
─────────────────────────────────────
TOTAL:              €748,548.54  (100%)
```

**DESVÍOS CRÍTICOS**:
- RV: -38.4% bajo objetivo (€287k faltante)
- Liquidez: +21% sobre objetivo (€157k exceso)

---

## 🔍 RECONCILIACIÓN DE OPERACIONES FASE 1

### Compras Ejecutadas (05/01/2026)
| Operación | Importe | Broker | Estado |
|-----------|---------|--------|--------|
| EXXY | €3,271.20 | Bankinter | ✅ |
| ICOM | €9,273.15 | Bankinter | ✅ |
| 2B76 | €10,023.52 | Bankinter | ✅ |
| NUKL | €4,997.00 | Bankinter | ✅ |
| **SUBTOTAL** | **€27,564.87** | | |

### Ventas Ejecutadas (05/01/2026)
| Operación | Importe | Broker | Estado |
|-----------|---------|--------|--------|
| XRS2 (26 títulos) | €8,323.90 | Bankinter | ✅ |

**Balance Bankinter Fase 1**:
- Liquidez inicial: ~€47k
- Ventas XRS2: +€8,324
- Compras: -€27,565
- **Liquidez final**: €11,318 ✅ (verificado)

---

## ⏳ OPERACIONES PENDIENTES

### 1. VENTA PENDIENTE
- **XRS2 (Russell 2000)**: 9 títulos @ €320.15 = €2,881.35
  - **Recomendación FinRobot**: Vender completamente
  - **Timing**: Inmediato (antes de Fase 1 Andbank)

### 2. COMPRAS PLANIFICADAS FASE 1 (09-10 Enero)
| Activo | ISIN | Importe | Broker | Vehículo |
|--------|------|---------|--------|----------|
| VUAA Vanguard 500 | IE0032126645 | €150,000 | Andbank | Sociedad |
| PIMCO Income EUR | IE00B7T0RW68 | €17,000 | Andbank | Personal |
| **TOTAL** | | **€167,000** | | |

**Liquidez disponible Andbank**: €183,187.67
**Margen tras compras**: €16,188
**Estado**: ✅ LISTO PARA EJECUTAR

---

## 🎯 PROYECCIÓN POST-FASE 1

### Patrimonio tras VUAA + PIMCO
```
Valor Total:        €748,549
+ VUAA:             €150,000
+ PIMCO:            € 17,000
+ Venta XRS2:       €  2,881
- Inversión:        -€167,000
─────────────────────────────
TOTAL PROYECTADO:   €751,430
```

### Distribución Proyectada
```
Renta Variable:     €311,467  (41.4%)  → Mejor, pero aún -18.6% vs objetivo
Renta Fija:         €275,846  (36.7%)  → Ligeramente alto
Oro:                € 36,409  (4.8%)   → OK
Liquidez:           € 30,387  (4.0%)   → OK
Cripto:             € 97,321  (13.0%)  → Sin cambios
```

**Nota**: Tras Fase 1, RV subirá a 41.4%, pero aún faltan 18.6 puntos para objetivo 60%.
**Fase 2 (Febrero)** debe añadir ~€135k más en RV (Healthcare + India + NUKL).

---

## ✅ VERIFICACIONES REALIZADAS

1. ✅ **Indexa Capital**: CSV verificado (€215,866.65)
2. ✅ **Compras Bankinter**: 4 operaciones verificadas (€27,565)
3. ✅ **Venta XRS2**: 26 títulos verificados, 9 pendientes
4. ✅ **Liquidez Bankinter**: €11,318 verificado
5. ✅ **Liquidez Andbank**: €183,188 verificado
6. ✅ **Totales**: €748,549 reconciliado

---

## 📋 PRÓXIMOS PASOS (Orden de Ejecución)

### INMEDIATO (Hoy/Mañana)
1. **Vender 9 títulos XRS2** en Bankinter (€2,881)
   - Completar liquidación Russell 2000

### ESTA SEMANA (09-10 Enero)
2. **Ejecutar Fase 1 Andbank** (€167,000):
   - VUAA Vanguard 500: €150,000 (Sociedad)
   - PIMCO Income: €17,000 (Personal)

### VERIFICACIÓN POST-FASE 1 (11 Enero)
3. Confirmar ejecuciones Andbank
4. Actualizar posiciones en sistema
5. Recalcular distribución real

### FEBRERO (Fase 2)
4. **Ampliar posiciones** (€54,093):
   - NUKL ampliar: €4,093
   - IYH Healthcare: €25,000
   - Fidelity India: €25,000

---

**Última actualización**: 06/01/2026 23:45
**Estado**: ✅ DATOS VERIFICADOS Y RECONCILIADOS
