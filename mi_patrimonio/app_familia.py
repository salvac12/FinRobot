"""
Dashboard Multi-Portfolio Familiar
Análisis completo individual y conjunto con FinRobot IA.
"""
import streamlit as st
import plotly.express as px
import plotly.graph_objects as go
import pandas as pd
from datetime import datetime
import sys
import os

# Configurar path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from config_portfolios import PORTFOLIOS
from multi_portfolio_analyzer import MultiPortfolioAnalyzer, ConsolidatedAnalyzer, CATEGORIAS
from risk_analyzer import get_risk_analyzer, RiskMetrics
from ai_advisor import get_advisor
from finrobot_agents import get_finrobot_advisor  # Agentes reales de FinRobot
from consultar_mercados_ayer import consultar_mercados_ayer

# ═══════════════════════════════════════════════════════════════════════════════
# CONFIGURACIÓN
# ═══════════════════════════════════════════════════════════════════════════════
st.set_page_config(
    page_title="Patrimonio Familiar",
    page_icon="🏠",
    layout="wide",
)

# Estilos CSS
st.markdown("""
<style>
    .main-header { font-size: 2.2rem; font-weight: 800; margin-bottom: 0.5rem; }
    .portfolio-card { padding: 20px; border-radius: 15px; color: white; margin: 10px 0; }
    .risk-card { padding: 15px; border-radius: 10px; margin: 10px 0; }
    .metric-box { background: #f8f9fa; padding: 15px; border-radius: 10px; text-align: center; }
    .risk-low { background: linear-gradient(135deg, #22C55E 0%, #16A34A 100%); color: white; }
    .risk-medium { background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%); color: white; }
    .risk-high { background: linear-gradient(135deg, #EF4444 0%, #DC2626 100%); color: white; }
</style>
""", unsafe_allow_html=True)

# ═══════════════════════════════════════════════════════════════════════════════
# ESTADO DE SESIÓN
# ═══════════════════════════════════════════════════════════════════════════════
if 'vista' not in st.session_state:
    st.session_state.vista = 'conjunto'

# ═══════════════════════════════════════════════════════════════════════════════
# FUNCIONES AUXILIARES
# ═══════════════════════════════════════════════════════════════════════════════
def mostrar_distribucion_pie(distribucion: dict, titulo: str = "Distribución"):
    """Muestra gráfico de pie de distribución"""
    categorias, valores, colores = [], [], []
    for cat, datos in distribucion.items():
        if datos.get('valor', 0) > 0:
            cat_info = CATEGORIAS.get(cat, {})
            categorias.append(cat_info.get('nombre', cat))
            valores.append(datos['valor'])
            colores.append(cat_info.get('color', '#666'))
    
    if valores:
        fig = px.pie(values=valores, names=categorias, hole=0.4, color_discrete_sequence=colores)
        fig.update_layout(title=titulo, showlegend=True, height=400)
        st.plotly_chart(fig, use_container_width=True)

def mostrar_comparativa_barras(distribucion: dict, objetivo: dict, titulo: str = "Actual vs Objetivo"):
    """Muestra gráfico de barras comparando actual vs objetivo"""
    categorias = list(CATEGORIAS.keys())
    actual = [distribucion.get(c, {}).get('pct', 0) for c in categorias]
    obj = [objetivo.get(c, 0) * 100 for c in categorias]
    nombres = [CATEGORIAS[c]['nombre'] for c in categorias]
    
    fig = go.Figure()
    fig.add_trace(go.Bar(name='Actual', x=nombres, y=actual, marker_color='#3B82F6'))
    fig.add_trace(go.Bar(name='Objetivo', x=nombres, y=obj, marker_color='#9CA3AF'))
    fig.update_layout(barmode='group', title=titulo, yaxis_title='%', height=400)
    st.plotly_chart(fig, use_container_width=True)

def calcular_pnl(posiciones: dict) -> tuple:
    """Calcula P&L total"""
    coste = sum(p.get('coste', 0) for p in posiciones.values())
    valor = sum(p.get('valor', 0) for p in posiciones.values())
    pnl = valor - coste
    pnl_pct = (pnl / coste * 100) if coste > 0 else 0
    return pnl, pnl_pct

def mostrar_metricas_riesgo(metricas: RiskMetrics):
    """Muestra las métricas de riesgo en formato visual"""
    # Score de riesgo con color
    risk_class = "risk-low" if metricas.score_riesgo <= 3 else "risk-medium" if metricas.score_riesgo <= 6 else "risk-high"
    
    st.markdown(f"""
    <div class="{risk_class}" style="padding: 20px; border-radius: 15px; text-align: center; margin-bottom: 20px;">
        <h2 style="margin: 0; color: white;">Score de Riesgo: {metricas.score_riesgo}/10</h2>
        <p style="margin: 5px 0 0 0; color: white; opacity: 0.9;">{metricas.categoria_riesgo}</p>
    </div>
    """, unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns(3)
    with col1:
        st.metric("📉 Volatilidad Anual", f"{metricas.volatilidad_anual:.1f}%")
        st.metric("📊 Sharpe Ratio", f"{metricas.sharpe_ratio:.2f}")
    with col2:
        st.metric("⚡ Beta", f"{metricas.beta:.2f}")
        st.metric("🎯 VaR 95%", f"{metricas.var_95:.2f}%")
    with col3:
        st.metric("📉 Max Drawdown Est.", f"{metricas.max_drawdown:.1f}%")
        st.metric("🎲 Concentración Top 3", f"{metricas.concentracion_top3:.1f}%")

def mostrar_tabla_posiciones(posiciones: dict, mostrar_portfolio: bool = False):
    """Muestra tabla de posiciones"""
    data = []
    for key, pos in posiciones.items():
        row = {
            'Activo': pos.get('nombre', key),
            'Valor €': pos.get('valor', 0),
            'Coste €': pos.get('coste', 0),
            'P&L €': pos.get('valor', 0) - pos.get('coste', 0),
            'P&L %': ((pos.get('valor', 0) / pos.get('coste', 1)) - 1) * 100 if pos.get('coste', 0) > 0 else 0,
            'Tipo': pos.get('tipo', 'N/A'),
        }
        if mostrar_portfolio:
            row['Portfolio'] = pos.get('portfolio_nombre', 'N/A')
        data.append(row)
    
    df = pd.DataFrame(data).sort_values('Valor €', ascending=False)
    
    # Formatear
    df_display = df.copy()
    df_display['Valor €'] = df_display['Valor €'].map('€{:,.0f}'.format)
    df_display['Coste €'] = df_display['Coste €'].map('€{:,.0f}'.format)
    df_display['P&L €'] = df_display['P&L €'].map('€{:+,.0f}'.format)
    df_display['P&L %'] = df_display['P&L %'].map('{:+.1f}%'.format)
    
    st.dataframe(df_display, use_container_width=True, hide_index=True)

def generar_resumen_para_finrobot(valor_total, distribucion, posiciones, perfil, pnl_pct):
    """Genera un resumen estructurado para pasar a FinRobot"""
    return {
        'valor_total': valor_total,
        'pnl_pct': pnl_pct,
        'distribucion': distribucion,
        'desviaciones': {
            cat: {
                'actual': datos.get('pct', 0),
                'objetivo': perfil.get('distribucion_objetivo', {}).get(cat, 0) * 100,
                'desviacion': datos.get('pct', 0) - perfil.get('distribucion_objetivo', {}).get(cat, 0) * 100
            }
            for cat, datos in distribucion.items()
        },
        'posiciones': posiciones,
        'perfil': perfil,
        'necesita_rebalanceo': True,
    }

# ═══════════════════════════════════════════════════════════════════════════════
# SIDEBAR - NAVEGACIÓN
# ═══════════════════════════════════════════════════════════════════════════════
with st.sidebar:
    st.markdown("## 🏠 Gestión Patrimonial")
    st.divider()
    
    st.markdown("### 👨‍👩‍👧 Vista")
    if st.button("🏠 Patrimonio Conjunto", use_container_width=True,
                 type="primary" if st.session_state.vista == 'conjunto' else "secondary"):
        st.session_state.vista = 'conjunto'
        st.rerun()
    
    st.divider()
    st.markdown("### 📁 Individuales")
    
    for port_id, port_data in PORTFOLIOS.items():
        emoji = port_data.get('emoji', '📁')
        nombre = port_data['nombre_corto']
        btn_type = "primary" if st.session_state.vista == port_id else "secondary"
        if st.button(f"{emoji} {nombre}", use_container_width=True, type=btn_type, key=f"nav_{port_id}"):
            st.session_state.vista = port_id
            st.rerun()
    
    st.divider()
    if st.button("🔄 Actualizar Datos", use_container_width=True):
        st.cache_data.clear()
        st.rerun()
    
    st.caption(f"Última actualización: {datetime.now().strftime('%H:%M')}")

# ═══════════════════════════════════════════════════════════════════════════════
# CONTENIDO PRINCIPAL
# ═══════════════════════════════════════════════════════════════════════════════

risk_analyzer = get_risk_analyzer()
advisor = get_advisor()

# ═══════════════════════════════════════════════════════════════════════════════
# VISTA CONJUNTO
# ═══════════════════════════════════════════════════════════════════════════════
if st.session_state.vista == 'conjunto':
    st.markdown('<h1 class="main-header">🏠 Patrimonio Conjunto Familiar</h1>', unsafe_allow_html=True)
    
    try:
        consolidated = ConsolidatedAnalyzer()
        resumen = consolidated.generar_resumen_consolidado()
        comparativa = consolidated.comparar_portfolios()
    except Exception as e:
        st.error(f"Error cargando datos: {e}")
        st.stop()
    
    # Calcular P&L y métricas de riesgo conjuntas
    pnl_total, pnl_pct = calcular_pnl(resumen['posiciones'])
    metricas_riesgo = risk_analyzer.calcular_metricas(
        resumen['distribucion'], 
        resumen['posiciones'],
        pnl_pct
    )
    
    # Header
    risk_color = "#22C55E" if metricas_riesgo.score_riesgo <= 3 else "#F59E0B" if metricas_riesgo.score_riesgo <= 6 else "#EF4444"
    st.markdown(f"""
    <div style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); padding: 25px; border-radius: 15px; color: white; margin-bottom: 20px;">
        <h2 style="margin:0; color: white;">Patrimonio Total Familiar</h2>
        <h1 style="margin: 10px 0; font-size: 3.5rem; color: white;">€{resumen['valor_total']:,.0f}</h1>
        <div style="display: flex; gap: 20px; flex-wrap: wrap;">
            <span style="background: rgba(255,255,255,0.2); padding: 8px 15px; border-radius: 8px;">
                P&L: {"+" if pnl_total >= 0 else ""}€{pnl_total:,.0f} ({pnl_pct:+.1f}%)
            </span>
            <span style="background: {risk_color}; padding: 8px 15px; border-radius: 8px;">
                Riesgo: {metricas_riesgo.score_riesgo}/10 ({metricas_riesgo.categoria_riesgo})
            </span>
            <span style="background: rgba(255,255,255,0.2); padding: 8px 15px; border-radius: 8px;">
                {resumen['num_portfolios']} portfolios • {datetime.now().strftime('%d/%m/%Y')}
            </span>
        </div>
    </div>
    """, unsafe_allow_html=True)
    
    # TABS PRINCIPALES
    tab1, tab2, tab3, tab4, tab5 = st.tabs([
        "📊 Dashboard", "📈 Distribución", "⚠️ Análisis Riesgo", "🤖 FinRobot IA", "📋 Comparativa"
    ])
    
    # --- TAB DASHBOARD ---
    with tab1:
        # Cards de portfolios individuales
        st.subheader("Patrimonios de la Familia")
        cols = st.columns(len(comparativa['comparativa']))
        for i, port in enumerate(comparativa['comparativa']):
            with cols[i]:
                color = port.get('color', '#6B7280')
                pnl_color = "#22C55E" if port['pnl'] >= 0 else "#EF4444"
                st.markdown(f"""
                <div class="portfolio-card" style="background: linear-gradient(135deg, {color} 0%, {color}99 100%);">
                    <h3 style="margin:0; color: white;">{port['emoji']} {port['nombre_corto']}</h3>
                    <h2 style="margin: 15px 0; color: white;">€{port['valor_total']:,.0f}</h2>
                    <div style="background: rgba(255,255,255,0.2); padding: 10px; border-radius: 10px;">
                        <span style="color: {pnl_color}; font-weight: bold;">
                            P&L: {"+" if port['pnl'] >= 0 else ""}€{port['pnl']:,.0f} ({port['pnl_pct']:+.1f}%)
                        </span>
                    </div>
                </div>
                """, unsafe_allow_html=True)
        
        st.divider()
        
        # POSICIONES POR SEPARADO DE CADA PATRIMONIO
        for port_id, port_resumen in resumen['resumenes_individuales'].items():
            port_cfg = PORTFOLIOS[port_id]
            with st.expander(f"{port_cfg['emoji']} **Posiciones {port_cfg['nombre_corto']}** ({len(port_resumen['posiciones'])} activos)", expanded=True):
                mostrar_tabla_posiciones(port_resumen['posiciones'], mostrar_portfolio=False)
        
        st.divider()
        st.subheader("📋 Vista Consolidada - Todas las Posiciones")
        mostrar_tabla_posiciones(resumen['posiciones'], mostrar_portfolio=True)
    
    # --- TAB DISTRIBUCIÓN ---
    with tab2:
        # DISTRIBUCIÓN POR SEPARADO DE CADA PATRIMONIO
        st.subheader("📊 Distribución por Patrimonio")
        
        for port_id, port_resumen in resumen['resumenes_individuales'].items():
            port_cfg = PORTFOLIOS[port_id]
            port_dist = port_resumen['distribucion']
            port_objetivo = port_cfg['DISTRIBUCION_OBJETIVO']
            
            with st.expander(f"{port_cfg['emoji']} **{port_cfg['nombre_corto']}** - €{port_resumen['valor_total']:,.0f}", expanded=True):
                col1, col2 = st.columns(2)
                
                with col1:
                    # Pie chart individual
                    mostrar_distribucion_pie(port_dist, f"Distribución {port_cfg['nombre_corto']}")
                
                with col2:
                    # Tabla de desviaciones individual
                    st.markdown(f"**Actual vs Objetivo:**")
                    for clase in CATEGORIAS.keys():
                        cat_info = CATEGORIAS.get(clase, {})
                        actual = port_dist.get(clase, {}).get('pct', 0)
                        objetivo = port_objetivo.get(clase, 0) * 100
                        desv = actual - objetivo
                        emoji_desv = "🟢" if abs(desv) <= 5 else "🟡" if abs(desv) <= 10 else "🔴"
                        st.write(f"{cat_info.get('emoji', '')} {cat_info.get('nombre', clase)}: {actual:.1f}% (obj: {objetivo:.0f}%) {emoji_desv}")
        
        st.divider()
        
        # DISTRIBUCIÓN CONSOLIDADA
        st.subheader("📈 Distribución Consolidada Familiar")
        
        # Gráfico de Pie Consolidado
        mostrar_distribucion_pie(resumen['distribucion'], "Distribución Global Familiar")
        
        st.divider()
        
        # Objetivo consolidado (promedio ponderado de ambos portfolios)
        objetivo_consolidado = {
            'renta_variable': 0.575,
            'renta_fija': 0.275,
            'oro': 0.04,
            'cripto': 0.06,
            'liquidez': 0.05,
        }
        
        # Gráfico de Barras Comparativo
        st.subheader("📊 Actual vs Objetivo Familiar")
        mostrar_comparativa_barras(resumen['distribucion'], objetivo_consolidado, "Comparación con Objetivo Consolidado")
        
        st.divider()
        
        # Tabla de Detalle Consolidada
        st.subheader("📋 Detalle Consolidado por Clase de Activo")
        detalle_data = []
        for clase, datos in resumen['distribucion'].items():
            cat_info = CATEGORIAS.get(clase, {})
            obj_pct = objetivo_consolidado.get(clase, 0) * 100
            desv = datos['pct'] - obj_pct
            estado = "🟢 OK" if abs(desv) <= 5 else "🟡 Revisar" if abs(desv) <= 10 else "🔴 Acción"
            detalle_data.append({
                'Clase': f"{cat_info.get('emoji', '')} {cat_info.get('nombre', clase)}",
                'Valor €': f"€{datos['valor']:,.0f}",
                'Actual %': f"{datos['pct']:.1f}%",
                'Objetivo %': f"{obj_pct:.1f}%",
                'Desviación': f"{desv:+.1f}%",
                'Estado': estado
            })
        st.dataframe(pd.DataFrame(detalle_data), use_container_width=True, hide_index=True)
    
    # --- TAB ANÁLISIS RIESGO ---
    with tab3:
        # ANÁLISIS DE RIESGO POR SEPARADO DE CADA PATRIMONIO
        st.subheader("⚠️ Análisis de Riesgo por Patrimonio")
        
        for port_id, port_resumen in resumen['resumenes_individuales'].items():
            port_cfg = PORTFOLIOS[port_id]
            port_dist = port_resumen['distribucion']
            
            # Calcular métricas de riesgo individuales
            port_pnl, port_pnl_pct = calcular_pnl(port_resumen['posiciones'])
            port_metricas = risk_analyzer.calcular_metricas(port_dist, port_resumen['posiciones'], port_pnl_pct)
            
            with st.expander(f"{port_cfg['emoji']} **{port_cfg['nombre_corto']}** - Riesgo: {port_metricas.score_riesgo}/10 ({port_metricas.categoria_riesgo})", expanded=True):
                col1, col2, col3 = st.columns(3)
                with col1:
                    st.metric("📉 Volatilidad", f"{port_metricas.volatilidad_anual:.1f}%")
                    st.metric("📊 Sharpe Ratio", f"{port_metricas.sharpe_ratio:.2f}")
                with col2:
                    st.metric("⚡ Beta", f"{port_metricas.beta:.2f}")
                    st.metric("🎯 VaR 95%", f"{port_metricas.var_95:.2f}%")
                with col3:
                    st.metric("📉 Max Drawdown", f"{port_metricas.max_drawdown:.1f}%")
                    st.metric("🎲 Concentración Top 3", f"{port_metricas.concentracion_top3:.1f}%")
        
        st.divider()
        
        # ANÁLISIS DE RIESGO CONSOLIDADO
        st.subheader("📊 Análisis de Riesgo Consolidado")
        mostrar_metricas_riesgo(metricas_riesgo)
        
        st.divider()
        st.markdown(risk_analyzer.generar_informe_riesgo(metricas_riesgo, "Patrimonio Conjunto"))
    
    # --- TAB FINROBOT IA ---
    with tab4:
        # FINROBOT POR SEPARADO PARA CADA PATRIMONIO
        st.subheader("🤖 FinRobot IA - Análisis por Patrimonio")
        st.info("🔗 **Usando agentes reales de FinRobot**: Market_Analyst (FinnHub) + Financial_Analyst + GPT-4o")
        
        # Obtener instancia de FinRobot real
        finrobot = get_finrobot_advisor()
        
        for port_id, port_resumen in resumen['resumenes_individuales'].items():
            port_cfg = PORTFOLIOS[port_id]
            port_perfil = port_cfg['PERFIL_INVERSOR']
            port_objetivo = port_cfg['DISTRIBUCION_OBJETIVO']
            port_pnl, port_pnl_pct = calcular_pnl(port_resumen['posiciones'])
            
            with st.expander(f"{port_cfg['emoji']} **{port_cfg['nombre_corto']}** - €{port_resumen['valor_total']:,.0f}", expanded=False):
                col1, col2 = st.columns(2)
                with col1:
                    capital_port = st.number_input(
                        f"💰 Capital nuevo (€)", 
                        min_value=0, value=0, step=5000,
                        key=f"cap_conjunto_{port_id}"
                    )
                with col2:
                    perfil_port = st.selectbox(
                        "📊 Perfil riesgo", 
                        ["conservador", "moderado", "agresivo", "muy_agresivo"],
                        index=["conservador", "moderado", "agresivo", "muy_agresivo"].index(
                            port_perfil.get('tolerancia_riesgo', 'moderado')
                        ) if port_perfil.get('tolerancia_riesgo', 'moderado') in ["conservador", "moderado", "agresivo", "muy_agresivo"] else 2,
                        key=f"perfil_conjunto_{port_id}"
                    )
                
                col1, col2 = st.columns(2)
                with col1:
                    if st.button(f"📊 Análisis Mercado", use_container_width=True, key=f"analisis_conjunto_{port_id}"):
                        with st.spinner("🔍 FinRobot consultando FinnHub..."):
                            tickers = [p.get('ticker') for p in port_resumen['posiciones'].values() if p.get('ticker')]
                            tickers = tickers[:4] if tickers else ['SPY', 'QQQ']
                            analisis = finrobot.analizar_mercado_para_rebalanceo(tickers)
                            st.markdown(analisis)
                
                with col2:
                    if st.button(f"🚀 Rebalancear (FinRobot)", use_container_width=True, key=f"rebal_conjunto_{port_id}", type="primary"):
                        with st.spinner("🤖 FinRobot: Analizando mercado + Generando plan..."):
                            resumen_port = generar_resumen_para_finrobot(
                                port_resumen['valor_total'], port_resumen['distribucion'],
                                port_resumen['posiciones'],
                                {**port_perfil, 'tolerancia_riesgo': perfil_port, 'distribucion_objetivo': port_objetivo},
                                port_pnl_pct
                            )
                            plan = finrobot.generar_rebalanceo_con_contexto(resumen_port, capital_port)
                            st.markdown(plan)
        
        st.divider()
        
        # FINROBOT PARA EL CONJUNTO
        st.subheader("🏠 FinRobot IA - Análisis Conjunto Familiar")
        st.info("🔗 **Usando agentes reales de FinRobot**: Market_Analyst (FinnHub) + Financial_Analyst + GPT-4o")
        
        col1, col2 = st.columns(2)
        with col1:
            capital_nuevo = st.number_input("💰 Capital nuevo a invertir (€)", min_value=0, value=0, step=10000, key="cap_familiar")
        with col2:
            perfil_riesgo = st.selectbox("📊 Perfil de riesgo objetivo", 
                                         ["conservador", "moderado", "agresivo", "muy_agresivo"],
                                         index=2, key="perfil_familiar")
        
        # Obtener instancia de FinRobot real
        finrobot = get_finrobot_advisor()
        
        col1, col2, col3, col4 = st.columns(4)
        
        with col1:
            if st.button("📊 Análisis Mercado (FinRobot)", use_container_width=True, key="analisis_familiar"):
                with st.spinner("🔍 FinRobot consultando FinnHub..."):
                    # Extraer tickers de todas las posiciones
                    tickers = [p.get('ticker') for p in resumen['posiciones'].values() if p.get('ticker')]
                    tickers = list(set(tickers))[:6] if tickers else ['SPY', 'QQQ', 'GLD']
                    analisis = finrobot.analizar_mercado_para_rebalanceo(tickers)
                    st.markdown(analisis)
        
        with col2:
            if st.button("💡 Ideas Inversión (FinRobot)", use_container_width=True, key="ideas_familiar"):
                with st.spinner("🔍 FinRobot analizando oportunidades..."):
                    ideas = finrobot.obtener_ideas_inversion_finrobot(perfil_riesgo=perfil_riesgo)
                    st.markdown(ideas)
        
        with col3:
            if st.button("🚀 Rebalanceo Familiar (FinRobot)", use_container_width=True, type="primary", key="rebal_familiar"):
                with st.spinner("🤖 FinRobot: Analizando mercado + Generando plan..."):
                    resumen_finrobot = generar_resumen_para_finrobot(
                        resumen['valor_total'], resumen['distribucion'], 
                        resumen['posiciones'], 
                        {'tolerancia_riesgo': perfil_riesgo, 'horizonte_anos': 15},
                        pnl_pct
                    )
                    plan = finrobot.generar_rebalanceo_con_contexto(resumen_finrobot, capital_nuevo)
                    st.markdown(plan)
        
        with col4:
            if st.button("📈 Mercados de Ayer", use_container_width=True, key="mercados_ayer_familiar", 
                         help="Consulta qué pasó ayer en los sectores recomendados (Semiconductores, Defensa, Salud/GLP-1, Materias Primas)"):
                with st.spinner("📊 Consultando mercados de ayer con FinRobot..."):
                    try:
                        # Llamar directamente a la función (modo silencioso para no mostrar logs)
                        analisis = consultar_mercados_ayer(silent=True)
                        if analisis:
                            st.markdown(analisis)
                            st.success("✅ Análisis completado")
                        else:
                            st.error("❌ No se pudo obtener el análisis")
                    except Exception as e:
                        st.error(f"❌ Error: {str(e)}")
                        import traceback
                        st.code(traceback.format_exc())
    
    # --- TAB COMPARATIVA ---
    with tab5:
        st.subheader("📋 Comparativa de Patrimonios")
        
        df_comp = pd.DataFrame(comparativa['comparativa'])
        
        col1, col2 = st.columns(2)
        with col1:
            # Barras
            colors = [p.get('color', '#6B7280') for p in comparativa['comparativa']]
            fig = go.Figure()
            fig.add_trace(go.Bar(name='Valor', x=df_comp['nombre_corto'], y=df_comp['valor_total'], marker_color=colors))
            fig.add_trace(go.Bar(name='Coste', x=df_comp['nombre_corto'], y=df_comp['coste_total'], marker_color=['#9CA3AF']*len(df_comp)))
            fig.update_layout(barmode='group', title="Valor vs Coste")
            st.plotly_chart(fig, use_container_width=True)
        
        with col2:
            # Pie
            fig_pie = px.pie(values=df_comp['valor_total'], names=df_comp['nombre_corto'], hole=0.4, color_discrete_sequence=colors)
            fig_pie.update_layout(title="Distribución Familiar")
            st.plotly_chart(fig_pie, use_container_width=True)

# ═══════════════════════════════════════════════════════════════════════════════
# VISTA INDIVIDUAL
# ═══════════════════════════════════════════════════════════════════════════════
else:
    portfolio_id = st.session_state.vista
    port_config = PORTFOLIOS.get(portfolio_id, {})
    
    try:
        analyzer = MultiPortfolioAnalyzer(portfolio_id)
        resumen = analyzer.generar_resumen()
    except Exception as e:
        st.error(f"Error: {e}")
        st.stop()
    
    # Calcular métricas
    pnl_total, pnl_pct = calcular_pnl(resumen['posiciones'])
    metricas_riesgo = risk_analyzer.calcular_metricas(
        resumen['distribucion'], 
        resumen['posiciones'],
        pnl_pct
    )
    
    # Header
    color = port_config.get('color', '#6B7280')
    emoji = port_config.get('emoji', '📁')
    nombre = port_config.get('nombre', 'Portfolio')
    risk_color = "#22C55E" if metricas_riesgo.score_riesgo <= 3 else "#F59E0B" if metricas_riesgo.score_riesgo <= 6 else "#EF4444"
    
    st.markdown(f"""
    <div style="background: linear-gradient(135deg, {color} 0%, {color}99 100%); 
                padding: 25px; border-radius: 15px; color: white; margin-bottom: 20px;">
        <h1 style="margin:0; color: white;">{emoji} {nombre}</h1>
        <h2 style="margin: 15px 0; font-size: 3rem; color: white;">€{resumen['valor_total']:,.0f}</h2>
        <div style="display: flex; gap: 15px; flex-wrap: wrap;">
            <span style="background: rgba(255,255,255,0.2); padding: 8px 15px; border-radius: 8px;">
                P&L: {"+" if pnl_total >= 0 else ""}€{pnl_total:,.0f} ({pnl_pct:+.1f}%)
            </span>
            <span style="background: {risk_color}; padding: 8px 15px; border-radius: 8px;">
                Riesgo: {metricas_riesgo.score_riesgo}/10
            </span>
            <span style="background: rgba(255,255,255,0.2); padding: 8px 15px; border-radius: 8px;">
                {len(resumen['posiciones'])} posiciones
            </span>
        </div>
    </div>
    """, unsafe_allow_html=True)
    
    # TABS
    tab1, tab2, tab3, tab4, tab5 = st.tabs([
        "📊 Dashboard", "📈 Distribución", "⚠️ Análisis Riesgo", "🤖 FinRobot IA", "⚙️ Perfil"
    ])
    
    # --- TAB DASHBOARD ---
    with tab1:
        col1, col2, col3, col4 = st.columns(4)
        with col1:
            st.metric("💰 Valor Total", f"€{resumen['valor_total']:,.0f}")
        with col2:
            st.metric("📊 P&L Total", f"€{pnl_total:+,.0f}", f"{pnl_pct:+.1f}%")
        with col3:
            st.metric("📁 Posiciones", len(resumen['posiciones']))
        with col4:
            st.metric("⚠️ Riesgo", f"{metricas_riesgo.score_riesgo}/10", metricas_riesgo.categoria_riesgo)
        
        st.divider()
        st.subheader("📋 Posiciones")
        mostrar_tabla_posiciones(resumen['posiciones'])
        
        # Gráfico top posiciones
        valores = [(p['nombre'], p['valor']) for p in resumen['posiciones'].values()]
        valores.sort(key=lambda x: x[1], reverse=True)
        df_top = pd.DataFrame(valores[:10], columns=['Activo', 'Valor'])
        fig = px.bar(df_top, x='Activo', y='Valor', color='Valor', color_continuous_scale='Blues')
        fig.update_layout(title="Top 10 Posiciones", xaxis_tickangle=-45)
        st.plotly_chart(fig, use_container_width=True)
    
    # --- TAB DISTRIBUCIÓN ---
    with tab2:
        st.subheader("📈 Distribución por Clase de Activo")
        
        # Gráfico de Pie
        mostrar_distribucion_pie(resumen['distribucion'], "Distribución Actual")
        
        st.divider()
        
        # Gráfico de Barras Comparativo
        st.subheader("📊 Actual vs Objetivo")
        mostrar_comparativa_barras(
            resumen['distribucion'], 
            analyzer.distribucion_objetivo,
            "Comparación con Objetivo"
        )
        
        st.divider()
        
        # Tabla de Desviaciones
        st.subheader("📋 Desviaciones del Objetivo")
        desv_data = []
        for clase, datos in resumen['desviaciones'].items():
            cat_info = CATEGORIAS.get(clase, {})
            desv = datos['desviacion_pct']
            estado = "🟢 OK" if abs(desv) <= 5 else "🟡 Revisar" if abs(desv) <= 10 else "🔴 Acción"
            desv_data.append({
                'Clase': f"{cat_info.get('emoji', '')} {cat_info.get('nombre', clase)}",
                'Actual %': f"{datos['actual_pct']:.1f}%",
                'Objetivo %': f"{datos['objetivo_pct']:.1f}%",
                'Desviación': f"{desv:+.1f}%",
                'Estado': estado
            })
        st.dataframe(pd.DataFrame(desv_data), use_container_width=True, hide_index=True)
    
    # --- TAB ANÁLISIS RIESGO ---
    with tab3:
        st.subheader(f"⚠️ Análisis de Riesgo - {port_config.get('nombre_corto', 'Portfolio')}")
        mostrar_metricas_riesgo(metricas_riesgo)
        
        st.divider()
        st.markdown(risk_analyzer.generar_informe_riesgo(metricas_riesgo, port_config.get('nombre_corto', 'Portfolio')))
    
    # --- TAB FINROBOT IA ---
    with tab4:
        st.subheader(f"🤖 FinRobot IA - {port_config.get('nombre_corto', 'Portfolio')}")
        
        st.info("🔗 **Usando agentes reales de FinRobot**: Market_Analyst (FinnHub) + Financial_Analyst + GPT-4o")
        
        col1, col2 = st.columns(2)
        with col1:
            capital_nuevo = st.number_input("💰 Capital nuevo (€)", min_value=0, value=0, step=5000, key=f"cap_{portfolio_id}")
        with col2:
            perfil_actual = resumen['perfil'].get('tolerancia_riesgo', 'moderado')
            perfil_riesgo = st.selectbox("📊 Perfil de riesgo", 
                                         ["conservador", "moderado", "agresivo", "muy_agresivo"],
                                         index=["conservador", "moderado", "agresivo", "muy_agresivo"].index(perfil_actual) if perfil_actual in ["conservador", "moderado", "agresivo", "muy_agresivo"] else 2,
                                         key=f"perfil_{portfolio_id}")
        
        st.divider()
        
        # Obtener instancia de FinRobot real
        finrobot = get_finrobot_advisor()
        
        col1, col2 = st.columns(2)
        
        with col1:
            if st.button("📊 Análisis de Mercado (FinRobot)", use_container_width=True, key=f"analisis_{portfolio_id}"):
                with st.spinner("🔍 FinRobot consultando FinnHub y YFinance..."):
                    # Extraer tickers del portfolio
                    tickers = [p.get('ticker') for p in resumen['posiciones'].values() if p.get('ticker')]
                    tickers = tickers[:5] if tickers else ['SPY', 'QQQ']
                    analisis = finrobot.analizar_mercado_para_rebalanceo(tickers)
                    st.markdown(analisis)
        
        with col2:
            if st.button("💡 Ideas de Inversión (FinRobot)", use_container_width=True, key=f"ideas_{portfolio_id}"):
                with st.spinner("🔍 FinRobot analizando oportunidades..."):
                    ideas = finrobot.obtener_ideas_inversion_finrobot(perfil_riesgo=perfil_riesgo)
                    st.markdown(ideas)
        
        st.divider()
        
        if st.button("🚀 Generar Plan de Rebalanceo (FinRobot)", use_container_width=True, type="primary", key=f"rebal_{portfolio_id}"):
            with st.spinner("🤖 FinRobot: Analizando mercado + Generando plan..."):
                resumen_finrobot = generar_resumen_para_finrobot(
                    resumen['valor_total'], resumen['distribucion'], 
                    resumen['posiciones'], 
                    {**resumen['perfil'], 'tolerancia_riesgo': perfil_riesgo},
                    pnl_pct
                )
                plan = finrobot.generar_rebalanceo_con_contexto(resumen_finrobot, capital_nuevo)
                st.markdown(plan)
    
    # --- TAB PERFIL ---
    with tab5:
        st.subheader("⚙️ Perfil del Inversor")
        
        perfil = resumen['perfil']
        
        col1, col2 = st.columns(2)
        
        with col1:
            st.markdown("**👤 Datos del Inversor:**")
            st.write(f"- Edad: {perfil.get('edad', 'N/A')} años")
            st.write(f"- Horizonte: {perfil.get('horizonte_anos', 'N/A')} años")
            st.write(f"- Tolerancia: {perfil.get('tolerancia_riesgo', 'N/A')}")
            st.write(f"- Objetivo: {perfil.get('objetivo', 'N/A')}")
        
        with col2:
            st.markdown("**🎯 Distribución Objetivo:**")
            for clase, pct in analyzer.distribucion_objetivo.items():
                cat_info = CATEGORIAS.get(clase, {})
                st.write(f"- {cat_info.get('nombre', clase)}: {pct*100:.0f}%")
        
        st.divider()
        st.markdown("**📊 Métricas de Riesgo Actuales:**")
        st.write(f"- Volatilidad esperada: {metricas_riesgo.volatilidad_anual:.1f}%")
        st.write(f"- Sharpe Ratio: {metricas_riesgo.sharpe_ratio:.2f}")
        st.write(f"- Beta: {metricas_riesgo.beta:.2f}")

# Footer
st.divider()
st.caption(f"Sistema de Gestión Patrimonial • OpenBB + GPT-4o + Risk Analyzer • {datetime.now().strftime('%d/%m/%Y %H:%M')}")
