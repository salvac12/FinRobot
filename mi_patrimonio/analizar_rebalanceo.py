"""
Análisis del Plan de Rebalanceo para Carrillo Bardo
Consulta a FinRobot sobre la propuesta de rebalanceo
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from finrobot_agents import get_finrobot_advisor
import logging

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

# Datos de la cartera actual y propuesta de rebalanceo
resumen_cartera = {
    "perfil": {
        "nombre": "Carrillo Bardo (Salva)",
        "edad": 45,
        "horizonte_anos": 15,
        "tolerancia_riesgo": "moderado-agresivo"
    },
    "valor_total": 910216,
    "posiciones": {
        "ITA_VanEck_Defense": {
            "nombre": "ITA (VanEck Defense)",
            "ticker": "ITA",
            "valor": 13125,
            "tipo": "ETF Defensa",
            "pnl_pct": 0.0,  # No especificado
            "accion_propuesta": "VENDER TODO - consolidar en DFEN"
        },
        "IWM_Russell_2000": {
            "nombre": "IWM (Russell 2000)",
            "ticker": "IWM",
            "valor": 11135,
            "tipo": "ETF Small Cap",
            "pnl_pct": 0.0,
            "accion_propuesta": "VENDER TODO - priorizar Large Cap"
        },
        "BOTZ_AI_BigData": {
            "nombre": "BOTZ (AI & Big Data)",
            "ticker": "BOTZ",
            "valor": 21043,
            "tipo": "ETF Temático",
            "pnl_pct": 0.0,
            "accion_propuesta": "VENDER TODO - rotar a SEMI (Semiconductores)"
        },
        "WF_Euro_Credit": {
            "nombre": "WF Euro Credit",
            "ticker": "N/A",
            "valor": 33000,
            "tipo": "Renta Fija",
            "pnl_pct": 0.0,
            "accion_propuesta": "REDUCIR €33,000 - ajustar RF a 30%"
        }
    },
    "desviaciones": {
        "renta_variable": {"actual_pct": 65, "objetivo_pct": 70, "desviacion_pct": -5},
        "renta_fija": {"actual_pct": 35, "objetivo_pct": 30, "desviacion_pct": +5},
        "oro": {"actual_pct": 0, "objetivo_pct": 0, "desviacion_pct": 0},
        "cripto": {"actual_pct": 0, "objetivo_pct": 0, "desviacion_pct": 0},
        "liquidez": {"actual_pct": 0, "objetivo_pct": 0, "desviacion_pct": 0}
    }
}

# Tickers a analizar (ventas y compras propuestas)
tickers_analizar = [
    # Ventas propuestas
    "ITA", "IWM", "BOTZ",
    # Compras propuestas - principales
    "SPY",  # Proxy para Vanguard U.S. 500
    "SEMI", "IUUS", "NVDA", "TSM", "GEV",
    # Referencias
    "QQQ", "VTI"
]

print("="*80)
print("ANÁLISIS DE REBALANCEO - CARTERA CARRILLO BARDO")
print("="*80)
print(f"\nValor Total de Cartera: €{resumen_cartera['valor_total']:,.0f}")
print(f"Perfil: {resumen_cartera['perfil']['tolerancia_riesgo'].title()}")
print(f"Horizonte: {resumen_cartera['perfil']['horizonte_anos']} años")

print("\n" + "="*80)
print("FASE 0: VENTAS PROPUESTAS")
print("="*80)
print(f"• ITA (VanEck Defense): €13,125 → Consolidar en DFEN")
print(f"• IWM (Russell 2000): €11,135 → Priorizar Large Cap")
print(f"• BOTZ (AI & Big Data): €21,043 → Rotar a SEMI")
print(f"• WF Euro Credit: Reducir €33,000 → Ajustar RF a 30%")
print(f"\nTOTAL LIQUIDEZ GENERADA: €78,303")

print("\n" + "="*80)
print("COMPRAS PROPUESTAS (Calendario 4 meses)")
print("="*80)
print("""
FASE 1 (Enero 2026):
• 05/01: Vanguard U.S. 500 - €182,000
• 07/01: PIMCO GIS Income (EUR Hedged) - €45,500

FASE 2 (Febrero 2026):
• 02/02: SEMI (iShares Semiconductors) - €32,000
• 04/02: IUUS (iShares Utilities) - €18,000
• 06/02: QDVG (iShares Health Care) - €23,000

FASE 3 (Marzo 2026):
• 02/03: NVDA (NVIDIA) - €13,600
• 04/03: GEV (GE Vernova) - €13,600
• 06/03: DFEN (VanEck Defense ETF) - €9,100

FASE 4 (Abril 2026):
• 02/04: TSM (TSMC) - €9,100
• 02/04: MT (ArcelorMittal) - €4,550

TOTAL INVERSIÓN: €350,450
""")

print("\n" + "="*80)
print("CONSULTANDO A FINROBOT MARKET_ANALYST...")
print("="*80)

# Inicializar FinRobot Advisor
advisor = get_finrobot_advisor()

# 1. Análisis de mercado para los tickers involucrados
print("\n📊 Obteniendo análisis de mercado actualizado...")
analisis_mercado = advisor.analizar_mercado_para_rebalanceo(tickers_analizar)

print("\n" + "="*80)
print("ANÁLISIS DE MERCADO (FINROBOT)")
print("="*80)
print(analisis_mercado)

# 2. Generar recomendación de rebalanceo con contexto de FinRobot
print("\n" + "="*80)
print("GENERANDO RECOMENDACIÓN FINROBOT...")
print("="*80)

# Crear un prompt específico para la propuesta
prompt_adicional = """
PROPUESTA ESPECÍFICA A EVALUAR:

**VENTAS (Fase 0 - Diciembre 2025)**:
1. Vender TODO ITA (€13,125) → Para consolidar en DFEN
2. Vender TODO IWM (€11,135) → Priorizar Large Cap sobre Small Cap
3. Vender TODO BOTZ (€21,043) → Rotar a SEMI (Semiconductores)
4. Reducir WF Euro Credit en €33,000 → Ajustar Renta Fija al 30%

**COMPRAS ESCALONADAS (4 meses)**:
- Enero: €227,500 (Vanguard U.S. 500 + PIMCO Income)
- Febrero: €73,000 (SEMI + IUUS + QDVG)
- Marzo: €36,300 (NVDA + GEV + DFEN)
- Abril: €13,650 (TSM + MT)

**PREGUNTAS CLAVE**:
1. ¿Es prudente vender TODO IWM (Small Cap) dado el contexto actual?
2. ¿Tiene sentido rotar de BOTZ a SEMI en este momento?
3. ¿El calendario de compras de 4 meses es apropiado o debería acelerarse/retrasarse?
4. ¿La concentración en €182k en Vanguard U.S. 500 es excesiva?
5. ¿Hay algún timing issue con las compras de semiconductores (SEMI, NVDA, TSM)?
6. ¿La reducción de Renta Fija en €33k es coherente con el perfil moderado-agresivo?

Proporciona un veredicto claro: PROCEDER / MODIFICAR / RECHAZAR con justificación.
"""

# Nota: Como generar_rebalanceo_con_contexto espera un resumen específico,
# vamos a usar el método de análisis de mercado directamente con un prompt personalizado
from openai import OpenAI
import json

# Cargar API key
config_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "OAI_CONFIG_LIST")
with open(config_path) as f:
    config = json.load(f)
api_key = config[0].get("api_key")
client = OpenAI(api_key=api_key)

system_prompt = """Eres FinRobot Financial Advisor, especializado en análisis de carteras y estrategias de rebalanceo.

Tu rol es evaluar propuestas de rebalanceo considerando:
1. Contexto de mercado actual
2. Perfil del inversor
3. Timing de operaciones
4. Diversificación y riesgo
5. Costes de oportunidad

IMPORTANTE:
- Sé CRÍTICO y objetivo
- Identifica riesgos específicos
- Sugiere alternativas si es necesario
- Usa datos del análisis de mercado para fundamentar

Responde en español con formato Markdown."""

user_prompt = f"""
## CONTEXTO DE MERCADO

{analisis_mercado}

---

## CARTERA ACTUAL

**Perfil**: {resumen_cartera['perfil']['tolerancia_riesgo'].title()}
**Valor Total**: €{resumen_cartera['valor_total']:,.0f}
**Horizonte**: {resumen_cartera['perfil']['horizonte_anos']} años

**Distribución Actual vs Objetivo**:
- Renta Variable: 65% (objetivo 70%) → -5%
- Renta Fija: 35% (objetivo 30%) → +5%

---

{prompt_adicional}

---

## TU ANÁLISIS

Proporciona:

### 1. VEREDICTO GENERAL
**PROCEDER** / **MODIFICAR** / **RECHAZAR**

### 2. ANÁLISIS POR OPERACIÓN
Para cada venta/compra propuesta, evalúa:
- ✅ Fortalezas
- ⚠️ Riesgos
- 💡 Alternativas (si aplica)

### 3. TIMING
¿Es este el momento adecuado para cada operación?

### 4. RECOMENDACIONES FINALES
Cambios específicos que sugerirías hacer al plan.

### 5. SCORE DE CONFIANZA
Del 1-10, ¿qué tan sólido es este plan de rebalanceo?
"""

print("\n🤖 Consultando al AI Financial Advisor...")

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_prompt}
    ],
    temperature=0.3,
    max_tokens=3000
)

recomendacion = response.choices[0].message.content

print("\n" + "="*80)
print("RECOMENDACIÓN FINROBOT")
print("="*80)
print(recomendacion)

print("\n" + "="*80)
print("FIN DEL ANÁLISIS")
print("="*80)
