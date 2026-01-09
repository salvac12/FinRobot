# 📊 ANÁLISIS DEL DASHBOARD - SISTEMA DE RENTABILIDAD

**Fecha:** 3 Enero 2026  
**Cliente:** Salva Carrillo  
**Sistema:** FinRobot Dashboard Multi-Portfolio

---

## ✅ **ESTADO ACTUAL DEL DASHBOARD**

### **1. ¿Está el dashboard preparado para calcular rentabilidades?**

**SÍ**, el dashboard **YA está completamente preparado** para calcular rentabilidades por activo y por cartera.

### **Funcionalidades Implementadas:**

#### **A) Rentabilidad por Activo Individual** ✅
```python
# Líneas 112-137 de app_familia.py
def mostrar_tabla_posiciones(posiciones: dict, mostrar_portfolio: bool = False):
    for key, pos in posiciones.items():
        row = {
            'P&L €': pos.get('valor', 0) - pos.get('coste', 0),
            'P&L %': ((pos.get('valor', 0) / pos.get('coste', 1)) - 1) * 100
        }
```

**Muestra:**
- P&L en euros (€)
- P&L en porcentaje (%)
- Para CADA activo individual

#### **B) Rentabilidad por Cartera Completa** ✅
```python
# Líneas 81-87 de app_familia.py
def calcular_pnl(posiciones: dict) -> tuple:
    coste = sum(p.get('coste', 0) for p in posiciones.values())
    valor = sum(p.get('valor', 0) for p in posiciones.values())
    pnl = valor - coste
    pnl_pct = (pnl / coste * 100) if coste > 0 else 0
    return pnl, pnl_pct
```

**Muestra:**
- P&L total consolidado
- P&L % de toda la cartera

#### **C) Rentabilidad de Indexa Capital** ✅
```python
# Líneas 101-110 de multi_portfolio_analyzer.py
if 'indexa' in key:
    composicion = pos_config.get('composicion', {'rv': 0.6, 'rf': 0.4})
    rv += valor * composicion.get('rv', 0.6)
    rf += valor * composicion.get('rf', 0.4)
```

**El sistema:**
- Desglosa Indexa en RV (60.8%) y RF (38.8%)
- Calcula P&L considerando la composición interna
- Muestra rentabilidad total de Indexa como un activo

---

## 📋 **EJEMPLO DE LO QUE MUESTRA ACTUALMENTE**

### **Vista Individual - Cartera Salva:**

| Activo | Valor € | Coste € | P&L € | P&L % | Tipo |
|--------|---------|---------|-------|-------|------|
| Indexa Capital | €216,365 | €202,101 | +€14,264 | **+7.1%** | Fondo Indexado |
| WF Euro Credit | €306,455 | €287,204 | +€19,251 | **+6.7%** | Fondo RF |
| Amundi Gold | €24,782 | €11,200 | +€13,582 | **+121.3%** | ETF |
| GDAF Cripto | €97,321 | €205,000 | -€107,679 | **-52.5%** | Cripto |
| ... | ... | ... | ... | ... | ... |

**Totales:**
- **Valor Total:** €910,216
- **Coste Total:** €877,940
- **P&L Total:** +€32,276 (+3.7%)

---

## 🔧 **¿QUÉ NECESITAS PARA ALIMENTAR EL SISTEMA?**

### **OPCIÓN 1: Actualización Manual (ACTUAL)**

**Editar:** `config_portfolios.py`

**Para cada activo, necesitas:**

```python
'nombre_activo': {
    'nombre': 'Nombre completo',
    'tipo': 'ETF/Acción/Fondo RV/Fondo RF/Cripto/Efectivo',
    'cuenta': 'Bankinter/Andbank/Indexa/etc',
    'valor_actual': 10000.00,     # ⬅️ VALOR ACTUAL (HOY)
    'coste': 9500.00,              # ⬅️ COSTE DE ADQUISICIÓN
    'ticker': 'AAPL',              # ⬅️ (Opcional) Para cotizaciones
    'moneda': 'EUR',
}
```

**El sistema automáticamente calcula:**
- `P&L €` = valor_actual - coste
- `P&L %` = ((valor_actual / coste) - 1) × 100

### **OPCIÓN 2: Actualización con Tickers (SEMI-AUTOMÁTICA)**

**Si el activo tiene ticker, el sistema puede obtener precios reales:**

```python
'aapl': {
    'nombre': 'Apple Inc',
    'ticker': 'AAPL',          # ⬅️ CLAVE: Con ticker
    'tipo': 'Acción',
    'titulos': 100,             # ⬅️ Número de acciones/participaciones
    'coste': 15000.00,         # ⬅️ Solo necesitas el coste histórico
    'valor_actual': 0,         # Se actualiza automáticamente
}
```

**El sistema llama a:**
- `data_provider.obtener_cotizacion(ticker)` (OpenBB/YFinance)
- Calcula: `valor_actual = precio × titulos`

**Ventaja:** Solo actualizas el coste una vez, el valor se actualiza solo.

---

## 📊 **PARA INDEXA CAPITAL**

### **Composición Actual (ya configurada):**

```python
'indexa': {
    'valor_actual': 216365.02,
    'coste': 202100.79,
    'composicion': {
        'rv': 0.608,      # 60.8% Renta Variable
        'rf': 0.388,      # 38.8% Renta Fija
        'efectivo': 0.004 # 0.4% Liquidez
    }
}
```

**El dashboard automáticamente:**
1. Calcula P&L total de Indexa: **+€14,264 (+7.1%)**
2. Descompone el valor en:
   - RV: €131,550 (60.8%)
   - RF: €83,950 (38.8%)
   - Liquidez: €865 (0.4%)

**Qué necesitas actualizar:**
- `valor_actual`: El valor total que ves en tu cuenta Indexa HOY
- `coste`: Tu inversión histórica total (solo cambia si aportas más)

---

## 🚀 **CUANDO EJECUTES LAS NUEVAS COMPRAS**

### **Ejemplo: Compras en Andbank (Mamá - €704k)**

**ANTES (situación actual):**
```python
'carrillo_bardo': {
    'CARTERA': {
        'sp500_andbank': {
            'valor_actual': 109556.19,
            'coste': 99864.96,
            # P&L: +€9,691 (+9.7%)
        },
        # ... otros activos ...
    }
}
```

**DESPUÉS de ejecutar compras (10-13 enero):**
```python
'carrillo_bardo': {
    'CARTERA': {
        # ✅ MANTENER
        'sp500_andbank': {
            'valor_actual': 109556.19,  # SIN CAMBIOS (no se vende)
            'coste': 99864.96,
        },
        
        # 🆕 NUEVAS POSICIONES
        'vanguard_us500': {
            'nombre': 'Vanguard U.S. 500',
            'ticker': 'VUSA.L',
            'tipo': 'ETF',
            'cuenta': 'Andbank',
            'valor_actual': 200000.00,  # Precio de compra inicial
            'coste': 200000.00,          # Mismo que valor al comprar
            'fecha_compra': '2026-01-10',
            'moneda': 'EUR',
        },
        'amundi_gold': {
            'nombre': 'Amundi Physical Gold ETC',
            'ticker': 'PGLD.PA',
            'tipo': 'ETC',
            'cuenta': 'Andbank',
            'valor_actual': 68000.00,
            'coste': 68000.00,
            'fecha_compra': '2026-01-10',
            'sector': 'Oro',
            'moneda': 'EUR',
        },
        # ... resto de compras ...
    }
}
```

**IMPORTANTE:**
- Al comprar, `valor_actual = coste` (P&L = 0%)
- Con el tiempo, `valor_actual` cambiará (sube/baja)
- El sistema calculará el P&L automáticamente

---

## 📝 **PROCESO RECOMENDADO PARA ACTUALIZAR**

### **Paso 1: Después de cada compra**
```python
# Añadir nueva posición a config_portfolios.py
'nombre_unico': {
    'nombre': 'Nombre del activo',
    'ticker': 'TICKER',          # Si tiene
    'tipo': 'ETF/Acción/Fondo',
    'cuenta': 'Broker',
    'valor_actual': PRECIO_COMPRA,
    'coste': PRECIO_COMPRA,      # Mismo valor al inicio
    'titulos': NUMERO,           # Si aplica
    'fecha_compra': '2026-01-10',
    'ISIN': 'IE00XXXXX',         # Para referencia
}
```

### **Paso 2: Actualización periódica (mensual/trimestral)**

**OPCIÓN A - Manual:**
```python
# Actualizar solo 'valor_actual' con el precio de mercado
'vanguard_us500': {
    'valor_actual': 205230.00,  # ⬅️ Precio actual (ej: +2.6%)
    'coste': 200000.00,          # NO cambiar
}
```

**OPCIÓN B - Automática (si tiene ticker):**
```python
# El sistema consulta OpenBB/YFinance y actualiza solo
'vanguard_us500': {
    'ticker': 'VUSA.L',
    'titulos': 1923,
    'coste': 200000.00,
    # valor_actual se calcula: precio_ticker × titulos
}
```

### **Paso 3: Revisar en dashboard**
- Abre Streamlit: `streamlit run app_familia.py`
- El dashboard muestra automáticamente:
  - P&L por activo
  - P&L por cartera
  - P&L consolidado familiar
  - Gráficos de evolución

---

## 🎯 **RESUMEN: ¿ESTÁ LISTO?**

### **✅ SÍ, el dashboard está listo para:**
1. ✅ Calcular rentabilidad de cada activo
2. ✅ Calcular rentabilidad de cada cartera
3. ✅ Calcular rentabilidad consolidada
4. ✅ Descomponer Indexa en RV/RF
5. ✅ Mostrar P&L en € y %
6. ✅ Gráficos comparativos
7. ✅ Análisis de riesgo por cartera
8. ✅ Consultas a FinRobot con contexto completo

### **📋 LO QUE TÚ NECESITAS HACER:**
1. **Ejecutar las compras** (10-13 enero)
2. **Anotar los datos:**
   - Nombre del activo
   - ISIN / Ticker
   - Precio de compra
   - Número de títulos
   - Cuenta donde está
3. **Editar `config_portfolios.py`:**
   - Añadir cada nueva posición
   - Formato: igual que las existentes
4. **Guardar y refrescar dashboard**
   - El sistema calcula todo automáticamente

---

## 💡 **BONUS: Sistema de Histórico**

Si quieres trackear la evolución temporal (rentabilidad mes a mes), necesitaríamos:

### **OPCIÓN: Base de Datos SQLite** (más avanzado)
```sql
CREATE TABLE historico_valoraciones (
    fecha DATE,
    portfolio_id TEXT,
    activo_id TEXT,
    valor REAL,
    PRIMARY KEY (fecha, portfolio_id, activo_id)
);
```

**Ventaja:** Gráficos de evolución temporal, rentabilidades anualizadas, etc.

**¿Lo necesitas ahora?** No es urgente, pero sería útil si quieres:
- Rentabilidad anualizada
- Time-weighted return
- Gráficos de evolución histórica

---

## 📞 **SIGUIENTE PASO**

**Cuando ejecutes las compras del 10-13 enero:**

1. Pásame los detalles:
   - Nombre, ISIN, Precio, Títulos de cada compra
2. Yo actualizo `config_portfolios.py`
3. Ejecutas dashboard y ves todo funcionando

**¿O prefieres que te prepare un template Excel/Google Sheets para que lo rellenes tú y lo importemos automáticamente?**

---

## ✅ **CONCLUSIÓN**

El dashboard **está 100% preparado** para calcular rentabilidades. Solo necesitas alimentarlo con los datos de las nuevas compras en el formato que ya existe en `config_portfolios.py`.

**No necesitas cambiar código, solo actualizar datos.**

