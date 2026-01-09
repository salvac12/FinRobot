"""
Análisis Fiscal: Optimización Cartera entre Sociedad y Patrimonio Personal
Consulta a FinRobot sobre la mejor estructura
"""
import json
import os
from datetime import datetime

# Cargar configuración
config_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "OAI_CONFIG_LIST")

try:
    with open(config_path) as f:
        config = json.load(f)
    api_key = config[0].get("api_key")
    print("✅ API key cargada correctamente")
except Exception as e:
    print(f"❌ Error cargando API key: {e}")
    exit(1)

try:
    from openai import OpenAI
    client = OpenAI(api_key=api_key)
    print("✅ Cliente OpenAI inicializado")
except Exception as e:
    print(f"❌ Error inicializando OpenAI: {e}")
    exit(1)

print("\n" + "="*80)
print("ANÁLISIS FISCAL - ESTRUCTURA SOCIEDAD vs PATRIMONIO PERSONAL")
print("="*80)
print(f"Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M')}")
print("Cliente: Carrillo Bardo (Salva)")
print("="*80)

# Datos de la cartera
contexto = """
## CONTEXTO DEL CLIENTE

**Perfil:**
- Nombre: Carrillo Bardo (Salva)
- Patrimonio Total: €910,216
- Residencia Fiscal: España
- Horizonte Inversión: 15 años
- Perfil Riesgo: Moderado-Agresivo

**Estructura Patrimonial:**
1. **Sociedad Inversora** (mayoría del patrimonio)
2. **Patrimonio Personal** (parte menor)

## CARTERA PLANIFICADA (Post-Rebalanceo)

### Renta Variable (~70%):
- VUAA (Vanguard U.S. 500): €120,000
- VOOV (Vanguard S&P 500 Value): €40,000
- WTEC (iShares World Tech): €22,000
- SEMI (iShares Semiconductors): €32,000
- IUUS (iShares Utilities): €12,000 (ajustado)
- QDVG (iShares Healthcare): €23,000
- NVDA (NVIDIA): €13,600
- GEV (GE Vernova): €13,600
- DFEN (VanEck Defense): €9,100
- TSM (TSMC): €9,100
- MT (ArcelorMittal): €4,550

**Subtotal RV**: ~€299,000

### Renta Fija (~30%):
- PIMCO GIS Income (EUR Hedged): €45,500
- WF Euro Credit (reducido): [Importe existente - €33,000]
- Otros fondos RF: [Existentes]

**Subtotal RF estimado**: ~€273,000

### Liquidez:
- Fondo Monetario: €18,000

---

## CONSIDERACIONES FISCALES ESPAÑA 2025-2026

### PERSONA FÍSICA:
- **Dividendos**: Tributación IRPF (19%-28% según tramo)
- **Plusvalías**:
  - <6k: 19%
  - 6k-50k: 21%
  - 50k-200k: 23%
  - >200k: 28%
- **Exención**: €6,000 anuales en dividendos (hasta 2026)
- **Deducciones**: No hay deducción por doble imposición internacional en ETFs

### SOCIEDAD (Impuesto Sociedades):
- **Tipo general**: 25%
- **Dividendos**:
  - Exención 95% si participación >5% + 1 año
  - Sin exención: 25% sobre dividendos
- **Plusvalías**: 25% (sin tramos)
- **Doble imposición**: Deducción por impuestos soportados en origen
- **Ventaja**: Diferimiento fiscal (no tributas hasta distribución)
- **Desventaja**: Doble tributación si extraes dinero (25% IS + IRPF al distribuir)

---

## TIPOS DE ACTIVOS Y SU FISCALIDAD

### ETFs Acumulativos (VUAA, VOOV, WTEC, SEMI, IUUS, QDVG, DFEN):
- **No reparten dividendos** → Fiscalidad solo al vender
- **Ventaja Persona Física**: Diferimiento + control timing fiscal
- **Ventaja Sociedad**: Diferimiento sin doble tributación interna

### ETFs Distribuidores:
- **Reparten dividendos** → Tributación anual obligatoria
- **Desventaja Persona Física**: Tributa cada año (19%-28%)
- **Desventaja Sociedad**: Tributa 25% si no hay exención

### Acciones Directas (NVDA, TSM, GEV, MT):
- **Dividendos**: Tributación anual
- **Retención origen**:
  - NVDA: 15% USA (vía convenio)
  - TSM: 21% Taiwán (vía convenio 10%)
  - GEV: 15% USA
  - MT: Variable según sede (Luxemburgo?)
- **Persona Física**: No puede deducir retenciones de ETFs, solo acciones directas
- **Sociedad**: Puede deducir retenciones vía convenios

### Fondos Activos (PIMCO, WF Euro Credit):
- **Traspaso entre fondos**: Diferimiento fiscal (solo persona física)
- **Ventaja ENORME Persona Física**: Puedes mover dinero sin tributar
- **Sociedad**: NO tiene ventaja de traspaso

---

## PREGUNTAS CLAVE PARA FINROBOT

1. **Distribución Óptima Sociedad vs Personal:**
   - ¿Qué activos poner en la sociedad?
   - ¿Qué activos poner a título personal?

2. **ETFs Acumulativos vs Distribuidores:**
   - ¿Priorizar acumulativos en sociedad o personal?

3. **Acciones con Dividendos (NVDA, TSM, etc):**
   - ¿Mejor en sociedad (deducción retenciones) o personal (exención €6k)?

4. **Fondos de Inversión:**
   - ¿Mantener todos en personal por ventaja de traspaso?

5. **Liquidez y Fondos Monetarios:**
   - ¿Dónde ubicar la liquidez?

6. **Gestión de Plusvalías:**
   - ¿Estrategia de venta en sociedad (flat 25%) vs personal (19-28%)?

7. **Rebalanceos Futuros:**
   - ¿Cómo afecta la estructura a los rebalanceos?

8. **Proporción Óptima:**
   - ¿Qué % del patrimonio en sociedad vs personal?
   - ¿60/40? ¿70/30? ¿80/20?
"""

system_prompt = """Eres FinRobot Tax Optimization Expert, especializado en planificación fiscal de inversiones para clientes españoles.

Tu experiencia incluye:
- Fiscalidad española (IRPF + Impuesto de Sociedades) actualizada a 2025
- Optimización de estructuras patrimoniales persona física vs sociedad
- Planificación fiscal de ETFs, fondos y acciones
- Estrategias de eficiencia fiscal en inversiones internacionales
- Convenios de doble imposición
- Normativa española de traspasos de fondos

IMPORTANTE:
1. Sé ESPECÍFICO con números y porcentajes
2. Considera TODAS las implicaciones fiscales (corto + largo plazo)
3. Propón una estructura CONCRETA y ACCIONABLE
4. Ten en cuenta retenciones en origen (USA, Taiwán, etc.)
5. Considera la ventaja del traspaso de fondos (solo persona física)
6. Analiza diferimiento fiscal vs tributación corriente
7. Ten en cuenta la doble imposición en sociedades (25% IS + IRPF al distribuir)

ENFOQUE:
- Maximizar eficiencia fiscal a 15 años
- Minimizar fricción fiscal en rebalanceos
- Optimizar ubicación de cada tipo de activo
- Aprovechar ventajas de cada vehículo

Responde en ESPAÑOL con formato Markdown estructurado y tablas comparativas."""

user_prompt = f"""
{contexto}

---

## SOLICITUD DE ANÁLISIS COMPLETO

Proporciona un análisis exhaustivo de cómo estructurar la cartera de €910k entre SOCIEDAD y PATRIMONIO PERSONAL.

### ESTRUCTURA DEL ANÁLISIS:

### 1. 🏛️ RESUMEN EJECUTIVO
- ¿Qué estructura recomiendas? (X% Sociedad / Y% Personal)
- Top 3 razones para esta distribución

### 2. 📊 COMPARATIVA FISCAL DETALLADA

Crea una tabla comparando fiscalidad de cada tipo de activo:

| Tipo Activo | Sociedad (IS 25%) | Personal (IRPF 19-28%) | ¿Mejor En? | Razón |
|-------------|-------------------|------------------------|------------|-------|
| ETF Acumulativo (VUAA, VOOV...) | ... | ... | ... | ... |
| ETF Distribuidor | ... | ... | ... | ... |
| Acción USA con div (NVDA, GEV) | ... | ... | ... | ... |
| Acción Taiwan (TSM) | ... | ... | ... | ... |
| Fondo Activo (PIMCO, WF) | ... | ... | ... | ... |
| Fondo Monetario | ... | ... | ... | ... |

### 3. 🎯 ASIGNACIÓN ESPECÍFICA RECOMENDADA

Para cada activo de la cartera, indica dónde colocarlo:

#### EN LA SOCIEDAD (€XXX,XXX total):
- [ ] VUAA €120k - Razón: ...
- [ ] VOOV €40k - Razón: ...
- [ ] WTEC €22k - Razón: ...
... (completa todos)

#### EN PATRIMONIO PERSONAL (€XXX,XXX total):
- [ ] PIMCO €45.5k - Razón: ...
- [ ] WF Euro Credit - Razón: ...
... (completa todos)

### 4. 💡 VENTAJAS DE CADA VEHÍCULO

#### Ventajas Sociedad:
1. ...
2. ...
3. ...

#### Ventajas Patrimonio Personal:
1. ...
2. ...
3. ...

### 5. 📈 ANÁLISIS DE ESCENARIOS

**Escenario A: Plusvalía de €50k en 5 años**
- Sociedad: € ... (impuestos)
- Personal: € ... (impuestos)
- Diferencia: € ...

**Escenario B: Dividendos €10k/año**
- Sociedad: € ... (impuestos)
- Personal: € ... (impuestos)
- Diferencia: € ...

**Escenario C: Rebalanceo vendiendo €100k**
- Sociedad: € ... (impuestos)
- Personal: € ... (impuestos + ventaja traspaso fondos)
- Diferencia: € ...

### 6. ⚠️ CONSIDERACIONES ESPECIALES

#### Retenciones en Origen:
- NVDA/GEV (USA 15%): ¿Dónde poner?
- TSM (Taiwan ~10%): ¿Dónde poner?

#### Traspasos de Fondos:
- ¿Cómo explotar esta ventaja fiscal?

#### Liquidez:
- ¿Dónde ubicar el fondo monetario?

### 7. 🔄 ESTRATEGIA DE REBALANCEO

¿Cómo afecta la estructura a futuros rebalanceos?
- Sociedad: ...
- Personal: ...

### 8. 📋 PLAN DE IMPLEMENTACIÓN

**PASO 1**: Definir proporción Sociedad/Personal (X%/Y%)

**PASO 2**: Asignar activos específicos
- Sociedad recibe: [lista con importes]
- Personal recibe: [lista con importes]

**PASO 3**: Consideraciones operativas
- Apertura cuentas broker
- Traspasos si aplica
- Documentación fiscal

### 9. 🎓 RECOMENDACIONES FINALES

1. ...
2. ...
3. ...

### 10. ⚡ QUICK REFERENCE TABLE

| Activo | Importe | ¿Sociedad o Personal? | Razón Clave |
|--------|---------|----------------------|-------------|
| VUAA | €120k | ... | ... |
| VOOV | €40k | ... | ... |
| WTEC | €22k | ... | ... |
... (todos los activos)

---

Sé específico, usa números reales, y proporciona una guía ACCIONABLE que pueda implementarse inmediatamente.
"""

print("\n🤖 Consultando a FinRobot Tax Optimization Expert...")
print("⏳ Análisis fiscal complejo - puede tomar 60-90 segundos...\n")

try:
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        temperature=0.2,  # Más bajo para precisión fiscal
        max_tokens=4000
    )

    analisis = response.choices[0].message.content

    print("="*80)
    print("ANÁLISIS FINROBOT - OPTIMIZACIÓN FISCAL SOCIEDAD vs PERSONAL")
    print("="*80)
    print(analisis)
    print("\n" + "="*80)
    print("FIN DEL ANÁLISIS FISCAL")
    print("="*80)

    # Guardar el análisis
    output_path = os.path.join(os.path.dirname(__file__), "analisis_fiscal_sociedad_personal.md")
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(f"# Análisis Fiscal - Estructura Sociedad vs Personal\n\n")
        f.write(f"**Cliente**: Carrillo Bardo (Salva)\n")
        f.write(f"**Patrimonio**: €910,216\n")
        f.write(f"**Fecha**: {datetime.now().strftime('%Y-%m-%d %H:%M')}\n\n")
        f.write("---\n\n")
        f.write(analisis)

    print(f"\n💾 Análisis guardado en: {output_path}")

except Exception as e:
    print(f"\n❌ Error durante el análisis: {e}")
    import traceback
    traceback.print_exc()
