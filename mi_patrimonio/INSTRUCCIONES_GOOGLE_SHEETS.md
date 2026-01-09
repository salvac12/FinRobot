# 📊 INSTRUCCIONES: Google Sheets de Carteras Familiares

**Archivo:** `CARTERAS_COMPLETAS_2026.csv`  
**Fecha Creación:** 3 Enero 2026  
**Versión:** 1.0

---

## 🚀 CÓMO IMPORTAR A GOOGLE SHEETS

### **Paso 1: Crear Nuevo Google Sheet**
1. Ve a [Google Sheets](https://sheets.google.com)
2. Click en "Nuevo" → "Hoja de cálculo en blanco"
3. Renombra: "Patrimonio Familiar Carrillo 2026"

### **Paso 2: Importar el CSV**
1. Click en "Archivo" → "Importar"
2. Click en "Subir" → Selecciona `CARTERAS_COMPLETAS_2026.csv`
3. **Configuración de importación:**
   - Ubicación de importación: **"Reemplazar hoja de cálculo"**
   - Tipo de separador: **"Coma"**
   - Convertir texto a números, fechas y fórmulas: **SÍ**
4. Click en "Importar datos"

### **Paso 3: Formatear (Opcional pero recomendado)**
1. Selecciona toda la columna A (CARTERA)
2. Format → Tamaño de texto → 11pt
3. Selecciona fila 1 (encabezados)
4. Format → Texto → **Negrita**
5. Format → Relleno → Color azul claro
6. Congela fila 1: View → Freeze → 1 row

---

## 📋 ESTRUCTURA DEL SHEET

### **Columnas:**

| Columna | Descripción | Ejemplo |
|---------|-------------|---------|
| **CARTERA** | Identificador de la cartera | 👤 CARRILLO SÁNCHEZ |
| **ACTIVO** | Nombre completo del activo | Amundi Physical Gold ETC |
| **ISIN** | Código ISIN internacional | FR0013416716 |
| **TICKER** | Símbolo de cotización | PGLD.PA |
| **TIPO** | Tipo de activo | ETF, Acción, Fondo RV, Cripto |
| **CUENTA** | Broker/Plataforma | Bankinter, Andbank, Indexa |
| **CATEGORIA** | Clasificación de activo | Renta Variable, Oro, Cripto |
| **TÍTULOS** | Número de acciones/participaciones | 400 |
| **PRECIO_UNITARIO** | Precio por título | 61.96 |
| **COSTE_TOTAL** | Inversión histórica total | 11,200.00 |
| **VALOR_ACTUAL** | Valor de mercado actual | 24,782.00 |
| **P&L_EUROS** | Ganancia/Pérdida en € | 13,582.00 |
| **P&L_PORCENTAJE** | Ganancia/Pérdida en % | 121.3% |
| **MONEDA** | EUR o USD | EUR |
| **ESTADO** | Estado actual | ✅ MANTENER, 🔴 VENDIDO |
| **FECHA_OPERACION** | Fecha de compra/venta | 03-Ene-2026 |
| **NOTAS** | Información adicional | "Cobertura cripto" |

---

## 🎨 CÓDIGOS DE ESTADO

### **Estados de Posiciones:**

| Emoji | Estado | Significado |
|-------|--------|-------------|
| ✅ | **MANTENER** | Posición actual en cartera |
| 🔴 | **VENDIDO** | Vendido recientemente (genera liquidez) |
| 💰 | **DISPONIBLE** | Liquidez disponible para invertir |
| 📋 | **PLANIFICADO** | Compra planificada pendiente de ejecutar |
| ⚠️ | **NO DISPONIBLE** | Activo no disponible en broker |
| 🎯 | **OBJETIVO** | Cartera objetivo post-compras |

---

## 📊 SECCIONES DEL SHEET

### **1. CARTERA CARRILLO SÁNCHEZ (SALVA)**
- **Filas 1-12:** Posiciones actuales que se mantienen
- **Fila 13:** Total cartera Salva (€910,216)
- **Filas 50-54:** Nuevas compras ejecutadas en Bankinter
- **Fila 56:** Liquidez disponible (€377,186)
- **Fila 57:** Cartera total post-compras

### **2. CARTERA CARRILLO BARDO (MAMÁ)**
- **Filas 15-21:** Posiciones actuales que se mantienen
- **Fila 22:** Total cartera pre-ventas
- **Filas 24-30:** Fondos vendidos en Andbank (02-03 enero)
- **Fila 32:** Cartera post-ventas actual
- **Fila 33:** Liquidez de ventas (€704,156)
- **Fila 34:** Patrimonio total Mamá

### **3. NUEVAS COMPRAS PLANIFICADAS MAMÁ**
- **Filas 36-44:** Compras 10-13 enero (€704k)
- **Fila 46:** Cartera objetivo post-compras
- **Fila 47:** Distribución objetivo

### **4. RESUMEN CONSOLIDADO**
- **Fila 58:** Patrimonio total familiar (€4.16M)
- **Fila 59:** Distribución consolidada

### **5. NOTAS IMPORTANTES**
- **Filas 61-68:** Aclaraciones fiscales, composiciones, etc.

---

## ✏️ CÓMO ACTUALIZAR DESPUÉS DE CADA COMPRA

### **Cuando ejecutes una compra planificada:**

1. **Busca la fila de la compra** (estado 📋 PLANIFICADO)

2. **Actualiza estos campos:**
   ```
   TÍTULOS: [Número real comprado]
   PRECIO_UNITARIO: [Precio real de ejecución]
   COSTE_TOTAL: TÍTULOS × PRECIO_UNITARIO
   VALOR_ACTUAL: [Igual que COSTE_TOTAL al momento de compra]
   ESTADO: Cambiar a ✅ MANTENER
   FECHA_OPERACION: [Fecha real de ejecución]
   ```

3. **Ejemplo:**
   ```
   ANTES:
   Vanguard U.S. 500 | IE0032126645 | VUSA.L | ETF | Andbank | €200,000 | | | 📋 PLANIFICADO
   
   DESPUÉS:
   Vanguard U.S. 500 | IE0032126645 | VUSA.L | ETF | Andbank | 1,923 | 104.01 | €200,000 | €200,000 | €0 | 0.0% | ✅ MANTENER | 10-Ene-2026
   ```

---

## 🔄 ACTUALIZACIÓN PERIÓDICA (MENSUAL/TRIMESTRAL)

### **Para actualizar valores de mercado:**

1. **Si tiene TICKER:**
   - Busca el precio actual en [Yahoo Finance](https://finance.yahoo.com) o tu broker
   - Actualiza `PRECIO_UNITARIO`
   - Calcula: `VALOR_ACTUAL = TÍTULOS × PRECIO_UNITARIO`

2. **Si NO tiene TICKER (fondos):**
   - Consulta tu extracto bancario/broker
   - Actualiza directamente `VALOR_ACTUAL`

3. **Recalcula automáticamente:**
   - Google Sheets puede hacerlo con fórmulas:
   ```
   En columna P&L_EUROS (L):
   =K2-J2
   
   En columna P&L_PORCENTAJE (M):
   =(K2/J2-1)*100&"%"
   ```

---

## 📊 CREAR GRÁFICOS AUTOMÁTICOS

### **Gráfico 1: Distribución por Categoría (Salva)**

1. Selecciona columnas: ACTIVO (B) y VALOR_ACTUAL (K) de filas 2-12
2. Insert → Chart → Pie chart
3. Título: "Distribución Cartera Salva"

### **Gráfico 2: Distribución por Categoría (Mamá)**

1. Selecciona columnas: ACTIVO (B) y VALOR_ACTUAL (K) de filas 15-21
2. Insert → Chart → Pie chart
3. Título: "Distribución Cartera Mamá"

### **Gráfico 3: P&L por Activo**

1. Selecciona columnas: ACTIVO (B) y P&L_PORCENTAJE (M) de todas las filas con estado ✅
2. Insert → Chart → Bar chart
3. Ordena: Mayor a menor
4. Título: "Rentabilidad por Activo"

---

## 🔍 FILTROS ÚTILES

### **Ver solo posiciones activas:**
1. Selecciona toda la tabla (Ctrl+A)
2. Data → Create a filter
3. En columna ESTADO → Marca solo ✅ MANTENER

### **Ver solo una cartera específica:**
1. Data → Create a filter
2. En columna CARTERA → Marca solo la cartera deseada

### **Ver solo activos con pérdidas:**
1. Data → Create a filter
2. En columna P&L_EUROS → Filtro personalizado: "< 0"

---

## 🔗 INTEGRACIÓN CON FINROBOT

### **Para exportar datos al dashboard:**

1. **Formato requerido:** Ya está en formato compatible
2. **Conversión a Python:**
   ```python
   import pandas as pd
   
   # Leer CSV
   df = pd.read_csv('CARTERAS_COMPLETAS_2026.csv')
   
   # Filtrar solo posiciones activas
   activas = df[df['ESTADO'] == '✅ MANTENER']
   
   # Actualizar config_portfolios.py
   # (Código Python para generar automáticamente)
   ```

3. **O manual:** Copiar valores de Google Sheets → `config_portfolios.py`

---

## 📱 ACCESO MÓVIL

### **Desde tu móvil/tablet:**
1. Descarga la app "Google Sheets" (iOS/Android)
2. Abre el archivo
3. Puedes consultar valores en tiempo real
4. Editar es posible pero más cómodo desde PC

---

## 🎯 CONSEJOS DE USO

### **✅ HACER:**
- ✅ Actualizar `VALOR_ACTUAL` mensualmente
- ✅ Anotar fecha en `FECHA_OPERACION` en cada compra/venta
- ✅ Usar `NOTAS` para información relevante
- ✅ Hacer copia de seguridad mensual (File → Make a copy)
- ✅ Compartir con acceso "Ver" a familia

### **❌ NO HACER:**
- ❌ NO borrar filas históricas (vendidos)
- ❌ NO modificar `COSTE_TOTAL` (es el coste histórico)
- ❌ NO cambiar estructura de columnas
- ❌ NO mezclar euros con otras monedas sin conversión

---

## 🔐 SEGURIDAD Y PRIVACIDAD

### **Recomendaciones:**
1. **Compartir con precaución:**
   - Solo con personas de confianza
   - Usar permisos "Ver" o "Comentar" (no "Editar")

2. **Backup automático:**
   - Google Drive ya hace backup automático
   - Pero haz copia manual mensual: File → Make a copy → "Patrimonio [Mes-Año]"

3. **Control de versiones:**
   - File → Version history
   - Puedes recuperar versiones anteriores

---

## 📞 SIGUIENTE PASO

### **Después de importar:**

1. ✅ Verifica que los datos se importaron correctamente
2. ✅ Formatea colores y estilos a tu gusto
3. ✅ Congela la fila de encabezados
4. ✅ Crea los gráficos recomendados
5. ✅ Comparte con familia (acceso "Ver")

### **Cuando ejecutes compras (10-13 enero):**

1. Busca las filas con 📋 PLANIFICADO
2. Actualiza con datos reales de ejecución
3. Cambia estado a ✅ MANTENER
4. Recalcula totales

---

## 🎉 ¡LISTO!

Ahora tienes un sistema completo para:
- 📊 Visualizar tu patrimonio familiar
- 📈 Trackear rentabilidades
- 💼 Planificar compras/ventas
- 📉 Analizar evolución histórica
- 🤖 Integrar con FinRobot dashboard

**Cualquier duda, consulta con FinRobot 🤖**

---

**Última actualización:** 3 Enero 2026  
**Autor:** FinRobot AI Assistant  
**Versión:** 1.0

