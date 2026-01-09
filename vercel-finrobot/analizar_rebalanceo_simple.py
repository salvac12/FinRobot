"""
Análisis Simplificado del Plan de Rebalanceo para Carrillo Bardo
Usa directamente OpenAI API sin dependencias de FinRobot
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
    print("\n💡 Instala openai con: pip install openai")
    exit(1)

print("\n" + "="*80)
print("ANÁLISIS DE REBALANCEO - CARTERA CARRILLO BARDO")
print("="*80)
print(f"Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M')}")

# Datos del análisis
propuesta = """
## CARTERA ACTUAL: CARRILLO SÁNCHEZ (SALVA)
**Importe Total**: €910,216
**Perfil**: Moderado-Agresivo | Horizonte: 15 años | Edad: ~45 años

### FASE 0: PREPARACIÓN (Diciembre 2025 - Última semana)

**VENTAS PROPUESTAS:**
1. **ITA (VanEck Defense)** - Vender TODO (€13,125)
   - Motivo: Consolidar en el nuevo ETF DFEN

2. **IWM (Russell 2000)** - Vender TODO (€11,135)
   - Motivo: El manual prioriza Large Cap y Temáticos sobre Small Cap

3. **BOTZ (AI & Big Data)** - Vender TODO (€21,043)
   - Motivo: Rotar a SEMI (Semiconductores) para exposición más directa

4. **WF Euro Credit** - REDUCIR €33,000
   - Motivo: Ajustar peso de Renta Fija al 30% objetivo

**TOTAL LIQUIDEZ GENERADA: €78,303**

---

### CALENDARIO DE COMPRAS (Enero - Abril 2026)

**FASE 1 (Enero 2026):**
- 05/01: IE0032126645 (Vanguard U.S. 500) - €182,000
- 07/01: PIMCO GIS Income (EUR Hedged) - €45,500
- **Subtotal**: €227,500

**FASE 2 (Febrero 2026):**
- 02/02: SEMI (iShares Semiconductors) - €32,000
- 04/02: IUUS (iShares Utilities) - €18,000
- 06/02: QDVG (iShares Health Care) - €23,000
- **Subtotal**: €73,000

**FASE 3 (Marzo 2026):**
- 02/03: NVDA (NVIDIA) - €13,600
- 04/03: GEV (GE Vernova) - €13,600
- 06/03: DFEN (VanEck Defense ETF) - €9,100
- **Subtotal**: €36,300

**FASE 4 (Abril 2026):**
- 02/04: TSM (TSMC) - €9,100
- 02/04: MT (ArcelorMittal) - €4,550
- **Subtotal**: €13,650

**TOTAL INVERSIÓN NUEVA: €350,450**

---

## OBJETIVOS DEL REBALANCEO

1. Ajustar Renta Fija del 35% actual al 30% objetivo (-5%)
2. Aumentar Renta Variable del 65% al 70% objetivo (+5%)
3. Consolidar posición de Defensa (ITA → DFEN)
4. Priorizar Large Cap sobre Small Cap (vender IWM)
5. Exposición más directa a semiconductores (BOTZ → SEMI + stocks)
6. Diversificación sectorial: Tech, Utilities, Healthcare, Defense, Materials

---

## PREGUNTAS CRÍTICAS PARA FINROBOT

1. **Timing de Mercado**: ¿Es prudente ejecutar estas ventas en Diciembre 2025?
   - ¿Hay consideraciones fiscales de fin de año?
   - ¿El contexto de mercado favorece estas rotaciones?

2. **Small Cap (IWM)**: ¿Vender TODO el Russell 2000 es correcto?
   - ¿Hay valor en small caps actualmente?
   - ¿O es mejor momento para large caps?

3. **Semiconductores**: ¿Rotar de BOTZ a SEMI + acciones directas?
   - ¿SEMI es mejor vehículo que BOTZ?
   - ¿NVDA y TSM están en buen punto de entrada?

4. **Concentración**: ¿€182k en Vanguard U.S. 500 es excesivo?
   - Representa ~20% de la cartera total
   - ¿Debería dividirse más?

5. **Calendario de 4 meses**: ¿Es apropiado este dollar-cost averaging?
   - ¿O debería acelerar/retrasar algunas compras?

6. **Renta Fija**: ¿Reducir €33k en WF Euro Credit es prudente?
   - ¿Cómo está el entorno de tipos de interés?
   - ¿Mejor momento para RF europea?

7. **Defense Rotation**: ¿ITA → DFEN tiene sentido?
   - ¿Diferencias entre ambos ETFs?
   - ¿Por qué consolidar?

8. **Utilities (IUUS)**: ¿Es buen momento para utilities?
   - Sector defensivo, ¿encaja con el perfil moderado-agresivo?
"""

system_prompt = """Eres FinRobot, un AI Financial Advisor especializado en análisis de carteras de inversión.

Tu experiencia incluye:
- Análisis fundamental y técnico de mercados
- Evaluación de estrategias de rebalanceo
- Gestión de riesgo y diversificación
- Market timing y análisis macroeconómico
- Conocimiento actualizado de mercados (hasta enero 2025)

IMPORTANTE:
1. Sé CRÍTICO y objetivo - no solo valides la propuesta
2. Identifica riesgos específicos y concretos
3. Considera el contexto de mercado actual (principios 2025)
4. Evalúa cada operación individualmente
5. Propón alternativas si ves problemas
6. Usa tu conocimiento hasta enero 2025

ENFOQUE:
- Analiza desde perspectiva de riesgo/beneficio
- Considera el perfil del inversor (moderado-agresivo, 15 años horizonte)
- Evalúa timing de cada operación
- Identifica posibles mejoras

Responde en ESPAÑOL con formato Markdown claro y estructurado."""

user_prompt = f"""
## SOLICITUD DE ANÁLISIS

Fecha actual: {datetime.now().strftime('%Y-%m-%d')}

{propuesta}

---

## TU ANÁLISIS COMPLETO

Proporciona un análisis exhaustivo estructurado así:

### 1. 🎯 VEREDICTO GENERAL
**[ PROCEDER / MODIFICAR / RECHAZAR ]**
Justificación en 2-3 líneas.

### 2. 📊 CONTEXTO DE MERCADO (Enero 2025)
Breve análisis del contexto actual para:
- Mercado de acciones US
- Semiconductores
- Small caps vs Large caps
- Renta Fija europea
- Sectores: Defense, Utilities, Healthcare

### 3. 🔍 ANÁLISIS DETALLADO POR OPERACIÓN

#### VENTAS (Fase 0)
Para cada venta propuesta:

**ITA → DFEN (€13,125)**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

**IWM - Vender TODO (€11,135)**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

**BOTZ → SEMI (€21,043)**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

**Reducir WF Euro Credit (€33,000)**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

#### COMPRAS (Fases 1-4)

**Vanguard U.S. 500 (€182,000) - 05/01**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

**SEMI (€32,000) - 02/02**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

**NVDA (€13,600) - 02/03**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

**TSM (€9,100) - 02/04**
- ✅ Pros:
- ⚠️ Contras:
- 💡 Recomendación:

(Resume brevemente: IUUS, QDVG, GEV, MT, PIMCO Income)

### 4. ⏰ EVALUACIÓN DEL TIMING

**Calendario de 4 meses:**
- ¿Es apropiado este escalonamiento?
- ¿Deberías acelerar o retrasar alguna operación?
- ¿El dollar-cost averaging tiene sentido aquí?

**Momento actual (Enero 2025):**
- ¿Es buen momento para estas rotaciones?
- ¿Hay eventos macroeconómicos a considerar?

### 5. ⚠️ RIESGOS PRINCIPALES

Lista los 5 riesgos más importantes de esta estrategia:
1. ...
2. ...
3. ...
4. ...
5. ...

### 6. 💡 RECOMENDACIONES ESPECÍFICAS

**CAMBIOS SUGERIDOS:**
1. ...
2. ...
3. ...

**ALTERNATIVAS:**
- ...

### 7. 📈 SCORE DE CONFIANZA

**Calificación del plan: X/10**

Distribución:
- Calidad de las ventas: X/10
- Calidad de las compras: X/10
- Timing: X/10
- Diversificación: X/10
- Gestión de riesgo: X/10

### 8. ✅ VEREDICTO FINAL

[ Un párrafo final con tu recomendación clara y accionable ]

---

Sé específico, usa números, y fundamenta cada punto con tu conocimiento de mercados.
"""

print("\n🤖 Consultando a FinRobot AI Advisor...")
print("⏳ Esto puede tomar 30-60 segundos...\n")

try:
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        temperature=0.3,
        max_tokens=4000
    )

    analisis = response.choices[0].message.content

    print("="*80)
    print("ANÁLISIS FINROBOT - PLAN DE REBALANCEO CARRILLO BARDO")
    print("="*80)
    print(analisis)
    print("\n" + "="*80)
    print("FIN DEL ANÁLISIS")
    print("="*80)

    # Guardar el análisis
    output_path = os.path.join(os.path.dirname(__file__), "analisis_rebalanceo_resultado.md")
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(f"# Análisis de Rebalanceo - Cartera Carrillo Bardo\n\n")
        f.write(f"**Fecha**: {datetime.now().strftime('%Y-%m-%d %H:%M')}\n\n")
        f.write("---\n\n")
        f.write(analisis)

    print(f"\n💾 Análisis guardado en: {output_path}")

except Exception as e:
    print(f"\n❌ Error durante el análisis: {e}")
    import traceback
    traceback.print_exc()
