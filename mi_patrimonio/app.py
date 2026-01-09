"""
Dashboard de Gestión Patrimonial
Incluye wizard de perfil y generación de carteras con IA.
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

from config import PERFILES_RIESGO, CATEGORIAS_ACTIVOS, ETFS_RECOMENDADOS
from portfolio import Portfolio, PerfilInversor, Posicion, listar_portfolios
from ai_advisor import get_advisor
from data_provider import get_data_provider

# ═══════════════════════════════════════════════════════════════════════════════
# CONFIGURACIÓN DE STREAMLIT
# ═══════════════════════════════════════════════════════════════════════════════
st.set_page_config(
    page_title="Gestor Patrimonial IA",
    page_icon="💰",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Estilos CSS
st.markdown("""
<style>
    .main-header {
        font-size: 2.5rem;
        font-weight: 800;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 1rem;
    }
    .wizard-card {
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        padding: 25px;
        border-radius: 15px;
        margin: 15px 0;
    }
    .metric-card {
        background: white;
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        text-align: center;
    }
    .positive { color: #10B981; }
    .negative { color: #EF4444; }
    .info-box {
        background: #EEF2FF;
        border-left: 4px solid #6366F1;
        padding: 15px;
        border-radius: 0 8px 8px 0;
        margin: 10px 0;
    }
    .success-box {
        background: #ECFDF5;
        border-left: 4px solid #10B981;
        padding: 15px;
        border-radius: 0 8px 8px 0;
        margin: 10px 0;
    }
</style>
""", unsafe_allow_html=True)

# ═══════════════════════════════════════════════════════════════════════════════
# ESTADO DE SESIÓN
# ═══════════════════════════════════════════════════════════════════════════════
if 'portfolio' not in st.session_state:
    st.session_state.portfolio = None
if 'perfil_temp' not in st.session_state:
    st.session_state.perfil_temp = {}
if 'vista' not in st.session_state:
    st.session_state.vista = 'inicio'
if 'cartera_generada' not in st.session_state:
    st.session_state.cartera_generada = None

# ═══════════════════════════════════════════════════════════════════════════════
# FUNCIONES AUXILIARES
# ═══════════════════════════════════════════════════════════════════════════════
def mostrar_distribucion_pie(distribucion: dict, titulo: str = "Distribución"):
    """Muestra gráfico de pie de distribución"""
    categorias = []
    valores = []
    colores = []
    
    for cat, datos in distribucion.items():
        if isinstance(datos, dict):
            valor = datos.get('valor', datos.get('pct', 0))
            if isinstance(valor, (int, float)) and valor > 0:
                categorias.append(CATEGORIAS_ACTIVOS.get(cat, {}).get('nombre', cat))
                valores.append(valor)
                colores.append(CATEGORIAS_ACTIVOS.get(cat, {}).get('color', '#666'))
        elif isinstance(datos, (int, float)) and datos > 0:
            categorias.append(CATEGORIAS_ACTIVOS.get(cat, {}).get('nombre', cat))
            valores.append(datos * 100 if datos < 1 else datos)
            colores.append(CATEGORIAS_ACTIVOS.get(cat, {}).get('color', '#666'))
    
    if valores:
        fig = px.pie(
            values=valores,
            names=categorias,
            hole=0.4,
            color_discrete_sequence=colores
        )
        fig.update_layout(title=titulo, showlegend=True)
        st.plotly_chart(fig, use_container_width=True)

def cargar_portfolio_existente():
    """Intenta cargar un portfolio existente"""
    portfolios = listar_portfolios()
    if portfolios:
        portfolio = Portfolio.cargar(portfolios[0])
        if portfolio:
            st.session_state.portfolio = portfolio
            st.session_state.vista = 'dashboard'
            return True
    return False

# ═══════════════════════════════════════════════════════════════════════════════
# VISTA: INICIO / WIZARD DE PERFIL
# ═══════════════════════════════════════════════════════════════════════════════
def mostrar_wizard():
    """Muestra el wizard de creación de perfil"""
    st.markdown('<h1 class="main-header">🎯 Configuración de tu Perfil de Inversor</h1>', unsafe_allow_html=True)
    
    st.markdown("""
    <div class="info-box">
        <strong>¿Para qué sirve esto?</strong><br>
        Tu perfil nos ayuda a generar recomendaciones personalizadas de inversión.
        Basándonos en tu edad, objetivos y tolerancia al riesgo, la IA diseñará
        una distribución de activos óptima para ti.
    </div>
    """, unsafe_allow_html=True)
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.subheader("📋 Datos Personales")
        
        nombre = st.text_input("Nombre del portfolio", value="Mi Patrimonio")
        edad = st.number_input("Tu edad", min_value=18, max_value=100, value=45)
        horizonte = st.slider("Horizonte de inversión (años)", 1, 40, 15,
                             help="¿Cuántos años planeas mantener estas inversiones?")
        aportacion = st.number_input("Aportación mensual (€)", min_value=0, max_value=50000, 
                                     value=0, step=100)
    
    with col2:
        st.subheader("🎯 Objetivos")
        
        objetivo = st.selectbox(
            "¿Cuál es tu objetivo principal?",
            options=[
                "Preservar mi capital (mínimo riesgo)",
                "Crecimiento moderado (equilibrio)",
                "Crecimiento agresivo (maximizar retorno)",
            ]
        )
        
        tolerancia = st.select_slider(
            "Tolerancia al riesgo",
            options=['conservador', 'moderado', 'agresivo', 'muy_agresivo'],
            value='moderado',
            format_func=lambda x: PERFILES_RIESGO[x]['nombre']
        )
        
        st.markdown(f"""
        <div class="wizard-card">
            <strong>Perfil: {PERFILES_RIESGO[tolerancia]['nombre']}</strong><br>
            {PERFILES_RIESGO[tolerancia]['descripcion']}
        </div>
        """, unsafe_allow_html=True)
        
        # Restricciones
        st.subheader("⚠️ Restricciones (opcional)")
        no_cripto = st.checkbox("No invertir en criptomonedas")
        no_vender_existente = st.checkbox("No vender posiciones existentes con pérdidas")
    
    st.divider()
    
    # Mostrar distribución sugerida
    st.subheader("📊 Distribución Sugerida para tu Perfil")
    
    col1, col2 = st.columns([2, 1])
    
    with col1:
        dist_perfil = PERFILES_RIESGO[tolerancia]['distribucion']
        mostrar_distribucion_pie(dist_perfil, f"Distribución {PERFILES_RIESGO[tolerancia]['nombre']}")
    
    with col2:
        st.markdown("**Detalle:**")
        for cat, pct in dist_perfil.items():
            emoji = CATEGORIAS_ACTIVOS.get(cat, {}).get('emoji', '📊')
            nombre_cat = CATEGORIAS_ACTIVOS.get(cat, {}).get('nombre', cat)
            st.write(f"{emoji} {nombre_cat}: **{pct*100:.0f}%**")
    
    st.divider()
    
    # Botones de acción
    col1, col2, col3 = st.columns([1, 1, 1])
    
    with col2:
        if st.button("🚀 Crear Mi Perfil y Generar Cartera", type="primary", use_container_width=True):
            restricciones = []
            if no_cripto:
                restricciones.append("no_cripto")
            if no_vender_existente:
                restricciones.append("no_vender_perdidas")
            
            perfil = PerfilInversor(
                nombre=nombre,
                edad=edad,
                horizonte_anos=horizonte,
                tolerancia_riesgo=tolerancia,
                objetivo=objetivo,
                aportacion_mensual=aportacion,
                restricciones=restricciones
            )
            
            portfolio = Portfolio(
                id=nombre.lower().replace(" ", "_"),
                nombre=nombre,
                perfil=perfil
            )
            
            st.session_state.portfolio = portfolio
            st.session_state.vista = 'generar_cartera'
            st.rerun()

# ═══════════════════════════════════════════════════════════════════════════════
# VISTA: GENERAR CARTERA
# ═══════════════════════════════════════════════════════════════════════════════
def mostrar_generador_cartera():
    """Muestra el generador de cartera con IA"""
    st.markdown('<h1 class="main-header">🤖 Genera tu Cartera con IA</h1>', unsafe_allow_html=True)
    
    portfolio = st.session_state.portfolio
    perfil = portfolio.perfil
    
    # Mostrar resumen del perfil
    col1, col2, col3 = st.columns(3)
    with col1:
        st.metric("Perfil de Riesgo", PERFILES_RIESGO[perfil.tolerancia_riesgo]['nombre'])
    with col2:
        st.metric("Horizonte", f"{perfil.horizonte_anos} años")
    with col3:
        st.metric("Edad", f"{perfil.edad} años")
    
    st.divider()
    
    # Input de capital
    st.subheader("💰 ¿Cuánto capital quieres invertir?")
    
    capital = st.number_input(
        "Capital inicial (€)",
        min_value=1000,
        max_value=10000000,
        value=100000,
        step=10000,
        help="El mínimo recomendado son €10,000 para una buena diversificación"
    )
    
    col1, col2 = st.columns(2)
    
    with col1:
        usar_ia = st.checkbox("🤖 Usar IA para personalizar", value=True,
                             help="GPT-4o analizará tu perfil y generará una cartera optimizada")
    
    with col2:
        if perfil.aportacion_mensual > 0:
            st.info(f"📅 Aportación mensual configurada: €{perfil.aportacion_mensual:,.0f}")
    
    st.divider()
    
    if st.button("✨ Generar Mi Cartera Personalizada", type="primary", use_container_width=True):
        
        with st.spinner("🤖 La IA está diseñando tu cartera personalizada..."):
            advisor = get_advisor()
            
            perfil_dict = perfil.to_dict()
            
            if usar_ia:
                cartera = advisor.generar_cartera_desde_cero(capital, perfil_dict)
            else:
                # Usar distribución estándar del perfil
                dist = perfil.get_distribucion_objetivo()
                cartera = {
                    'cartera': [],
                    'distribucion_resultante': {
                        cat: {'porcentaje': pct*100, 'monto': capital * pct}
                        for cat, pct in dist.items()
                    },
                    'justificacion': f"Cartera basada en perfil {PERFILES_RIESGO[perfil.tolerancia_riesgo]['nombre']}"
                }
                # Añadir ETFs recomendados
                for cat, pct in dist.items():
                    if pct > 0 and cat in ETFS_RECOMENDADOS:
                        etf = ETFS_RECOMENDADOS[cat][0]
                        cartera['cartera'].append({
                            'ticker': etf['ticker'],
                            'nombre': etf['nombre'],
                            'categoria': cat,
                            'porcentaje': pct * 100,
                            'monto': capital * pct,
                            'justificacion': etf['descripcion']
                        })
            
            st.session_state.cartera_generada = cartera
    
    # Mostrar cartera generada
    if st.session_state.cartera_generada:
        cartera = st.session_state.cartera_generada
        
        if 'error' in cartera:
            st.error(f"Error generando cartera: {cartera['error']}")
            st.code(cartera.get('respuesta_raw', ''))
        else:
            st.markdown("""
            <div class="success-box">
                <strong>✅ ¡Cartera generada con éxito!</strong><br>
                Revisa las recomendaciones y acepta para crear tu portfolio.
            </div>
            """, unsafe_allow_html=True)
            
            # Mostrar justificación
            if 'justificacion' in cartera:
                st.info(f"💡 **Estrategia:** {cartera['justificacion']}")
            
            # Mostrar distribución
            col1, col2 = st.columns([1, 1])
            
            with col1:
                st.subheader("📊 Distribución Resultante")
                dist_result = cartera.get('distribucion_resultante', {})
                if dist_result:
                    mostrar_distribucion_pie(
                        {k: v.get('porcentaje', 0) for k, v in dist_result.items()},
                        "Tu Cartera"
                    )
            
            with col2:
                st.subheader("📋 Detalle por Categoría")
                for cat, datos in cartera.get('distribucion_resultante', {}).items():
                    if isinstance(datos, dict) and datos.get('monto', 0) > 0:
                        emoji = CATEGORIAS_ACTIVOS.get(cat, {}).get('emoji', '📊')
                        nombre = CATEGORIAS_ACTIVOS.get(cat, {}).get('nombre', cat)
                        st.write(f"{emoji} **{nombre}**: €{datos.get('monto', 0):,.0f} ({datos.get('porcentaje', 0):.0f}%)")
            
            # Mostrar activos específicos
            st.subheader("🎯 Activos Recomendados")
            
            activos_data = []
            for activo in cartera.get('cartera', []):
                activos_data.append({
                    'Ticker': activo.get('ticker', ''),
                    'Nombre': activo.get('nombre', ''),
                    'Categoría': CATEGORIAS_ACTIVOS.get(activo.get('categoria', ''), {}).get('nombre', activo.get('categoria', '')),
                    'Monto (€)': f"€{activo.get('monto', 0):,.0f}",
                    '%': f"{activo.get('porcentaje', 0):.0f}%",
                    'Justificación': activo.get('justificacion', '')[:50] + '...' if len(activo.get('justificacion', '')) > 50 else activo.get('justificacion', '')
                })
            
            if activos_data:
                df = pd.DataFrame(activos_data)
                st.dataframe(df, use_container_width=True, hide_index=True)
            
            # Próximos pasos
            if 'proximos_pasos' in cartera:
                st.subheader("📝 Próximos Pasos")
                for i, paso in enumerate(cartera['proximos_pasos'], 1):
                    st.write(f"{i}. {paso}")
            
            st.divider()
            
            # Botón para aceptar
            col1, col2, col3 = st.columns([1, 2, 1])
            with col2:
                if st.button("✅ Aceptar y Crear Portfolio", type="primary", use_container_width=True):
                    # Crear posiciones en el portfolio
                    for activo in cartera.get('cartera', []):
                        posicion = Posicion(
                            id=activo.get('ticker', '').lower().replace('.', '_'),
                            nombre=activo.get('nombre', ''),
                            ticker=activo.get('ticker'),
                            tipo='ETF',
                            categoria=activo.get('categoria', 'renta_variable'),
                            valor_actual=activo.get('monto', 0),
                            coste=activo.get('monto', 0),
                            moneda='EUR'
                        )
                        portfolio.agregar_posicion(posicion)
                    
                    portfolio.guardar()
                    st.session_state.vista = 'dashboard'
                    st.rerun()

# ═══════════════════════════════════════════════════════════════════════════════
# VISTA: DASHBOARD PRINCIPAL
# ═══════════════════════════════════════════════════════════════════════════════
def mostrar_dashboard():
    """Muestra el dashboard principal del portfolio"""
    portfolio = st.session_state.portfolio
    
    if not portfolio:
        st.warning("No hay portfolio cargado")
        st.session_state.vista = 'inicio'
        st.rerun()
        return
    
    # Header
    st.markdown(f'<h1 class="main-header">💰 {portfolio.nombre}</h1>', unsafe_allow_html=True)
    
    # Botón actualizar precios
    col1, col2, col3 = st.columns([2, 1, 1])
    with col3:
        if st.button("🔄 Actualizar Precios"):
            with st.spinner("Obteniendo precios de OpenBB..."):
                portfolio.actualizar_precios()
                st.success("✅ Precios actualizados")
    
    # Métricas principales
    resumen = portfolio.generar_resumen()
    
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        st.metric(
            "💰 Valor Total",
            f"€{resumen['valor_total']:,.0f}",
            f"{resumen['pnl_pct']:+.1f}%"
        )
    with col2:
        pnl_color = "positive" if resumen['pnl'] >= 0 else "negative"
        st.metric(
            "📈 P&L",
            f"€{resumen['pnl']:+,.0f}",
            f"{'Ganancia' if resumen['pnl'] >= 0 else 'Pérdida'}"
        )
    with col3:
        st.metric("📊 Posiciones", resumen['num_posiciones'])
    with col4:
        rebal = "⚠️ Sí" if resumen['necesita_rebalanceo'] else "✅ No"
        st.metric("🔄 Rebalanceo", rebal)
    
    # Información de datos
    data_provider = get_data_provider()
    st.caption(f"💱 EUR/USD: {data_provider.eur_usd_rate:.4f} | 🕐 Última actualización: {resumen.get('ultima_actualizacion', 'N/A')}")
    
    st.divider()
    
    # Tabs principales
    tab1, tab2, tab3, tab4 = st.tabs(["📊 Resumen", "📈 Distribución", "🤖 IA Advisor", "⚙️ Configuración"])
    
    # TAB RESUMEN
    with tab1:
        col1, col2 = st.columns([2, 1])
        
        with col1:
            st.subheader("📋 Posiciones")
            
            posiciones_data = []
            for pos in resumen['posiciones'].values():
                posiciones_data.append({
                    'Nombre': pos['nombre'],
                    'Ticker': pos.get('ticker', '-'),
                    'Valor': f"€{pos['valor_actual']:,.0f}",
                    'Coste': f"€{pos['coste']:,.0f}",
                    'P&L': f"€{pos['valor_actual'] - pos['coste']:+,.0f}",
                    'P&L %': f"{((pos['valor_actual']/pos['coste'])-1)*100 if pos['coste'] > 0 else 0:+.1f}%",
                    'Categoría': CATEGORIAS_ACTIVOS.get(pos['categoria'], {}).get('nombre', pos['categoria'])
                })
            
            df = pd.DataFrame(posiciones_data)
            st.dataframe(df, use_container_width=True, hide_index=True)
        
        with col2:
            st.subheader("📊 Por Categoría")
            mostrar_distribucion_pie(resumen['distribucion'], "Distribución Actual")
    
    # TAB DISTRIBUCIÓN
    with tab2:
        st.subheader("📈 Distribución Actual vs Objetivo")
        
        desv = resumen['desviaciones']
        
        # Gráfico de barras comparativo
        categorias = []
        actuales = []
        objetivos = []
        
        for cat in ['renta_variable', 'renta_fija', 'oro', 'cripto', 'liquidez']:
            categorias.append(CATEGORIAS_ACTIVOS.get(cat, {}).get('nombre', cat))
            actuales.append(desv.get(cat, {}).get('actual', 0))
            objetivos.append(desv.get(cat, {}).get('objetivo', 0))
        
        fig = go.Figure()
        fig.add_trace(go.Bar(name='Actual', x=categorias, y=actuales, marker_color='#6366F1'))
        fig.add_trace(go.Bar(name='Objetivo', x=categorias, y=objetivos, marker_color='#D1D5DB'))
        fig.update_layout(barmode='group', title='Distribución Actual vs Objetivo (%)')
        st.plotly_chart(fig, use_container_width=True)
        
        # Tabla de desviaciones
        st.subheader("📊 Desviaciones")
        desv_data = []
        for cat, datos in desv.items():
            emoji = "🟢" if abs(datos['desviacion']) <= 5 else "🟡" if abs(datos['desviacion']) <= 10 else "🔴"
            desv_data.append({
                'Categoría': CATEGORIAS_ACTIVOS.get(cat, {}).get('nombre', cat),
                'Actual': f"{datos['actual']:.1f}%",
                'Objetivo': f"{datos['objetivo']:.1f}%",
                'Desviación': f"{emoji} {datos['desviacion']:+.1f}%"
            })
        st.dataframe(pd.DataFrame(desv_data), use_container_width=True, hide_index=True)
    
    # TAB IA ADVISOR
    with tab3:
        st.subheader("🤖 Asesor IA")
        
        subtab1, subtab2, subtab3 = st.tabs(["📋 Plan Rebalanceo", "💡 Ideas Inversión", "⚡ Análisis Rápido"])
        
        with subtab1:
            capital_nuevo = st.number_input("Capital nuevo a invertir (€)", min_value=0, value=0, step=1000)
            
            if st.button("🚀 Generar Plan de Rebalanceo", use_container_width=True):
                with st.spinner("IA analizando tu portfolio..."):
                    advisor = get_advisor()
                    plan = advisor.generar_plan_rebalanceo(resumen, capital_nuevo)
                    st.markdown(plan)
        
        with subtab2:
            sector = st.selectbox("Filtrar por sector (opcional)", 
                                 ["Todos", "Tecnología", "Salud", "Energía", "Finanzas", "Consumo"])
            
            if st.button("🔍 Buscar Ideas", use_container_width=True):
                with st.spinner("Buscando oportunidades..."):
                    advisor = get_advisor()
                    sector_param = None if sector == "Todos" else sector
                    ideas = advisor.obtener_ideas_inversion(sector_param, portfolio.perfil.tolerancia_riesgo)
                    st.markdown(ideas)
        
        with subtab3:
            if st.button("⚡ Análisis Rápido", use_container_width=True):
                with st.spinner("Analizando..."):
                    advisor = get_advisor()
                    analisis = advisor.analisis_rapido(resumen)
                    st.markdown(analisis)
    
    # TAB CONFIGURACIÓN
    with tab4:
        st.subheader("⚙️ Configuración del Portfolio")
        
        col1, col2 = st.columns(2)
        
        with col1:
            st.markdown("**📋 Datos del Portfolio**")
            st.json({
                'ID': portfolio.id,
                'Nombre': portfolio.nombre,
                'Posiciones': len(portfolio.posiciones),
                'Valor Total': f"€{portfolio.valor_total:,.0f}",
            })
        
        with col2:
            st.markdown("**👤 Perfil del Inversor**")
            st.json(portfolio.perfil.to_dict())
        
        st.divider()
        
        col1, col2 = st.columns(2)
        with col1:
            if st.button("💾 Guardar Portfolio"):
                portfolio.guardar()
                st.success("✅ Portfolio guardado")
        with col2:
            if st.button("🗑️ Nuevo Portfolio", type="secondary"):
                st.session_state.portfolio = None
                st.session_state.cartera_generada = None
                st.session_state.vista = 'inicio'
                st.rerun()

# ═══════════════════════════════════════════════════════════════════════════════
# SIDEBAR
# ═══════════════════════════════════════════════════════════════════════════════
with st.sidebar:
    st.markdown("## 💰 Gestor Patrimonial")
    st.divider()
    
    # Navegación
    if st.session_state.portfolio:
        st.success(f"📁 {st.session_state.portfolio.nombre}")
        
        if st.button("📊 Dashboard", use_container_width=True):
            st.session_state.vista = 'dashboard'
            st.rerun()
        
        if st.button("🔄 Regenerar Cartera", use_container_width=True):
            st.session_state.vista = 'generar_cartera'
            st.rerun()
    else:
        st.info("No hay portfolio activo")
    
    st.divider()
    
    if st.button("➕ Nuevo Portfolio", use_container_width=True):
        st.session_state.portfolio = None
        st.session_state.cartera_generada = None
        st.session_state.vista = 'inicio'
        st.rerun()
    
    # Cargar existente
    portfolios = listar_portfolios()
    if portfolios:
        st.divider()
        st.markdown("**📂 Portfolios Guardados**")
        for p_id in portfolios:
            if st.button(f"📁 {p_id}", key=f"load_{p_id}", use_container_width=True):
                portfolio = Portfolio.cargar(p_id)
                if portfolio:
                    st.session_state.portfolio = portfolio
                    st.session_state.vista = 'dashboard'
                    st.rerun()
    
    st.divider()
    st.caption(f"🕐 {datetime.now().strftime('%d/%m/%Y %H:%M')}")

# ═══════════════════════════════════════════════════════════════════════════════
# ROUTER DE VISTAS
# ═══════════════════════════════════════════════════════════════════════════════
if st.session_state.vista == 'inicio':
    # Intentar cargar portfolio existente
    if not st.session_state.portfolio and listar_portfolios():
        if cargar_portfolio_existente():
            st.rerun()
    mostrar_wizard()

elif st.session_state.vista == 'generar_cartera':
    mostrar_generador_cartera()

elif st.session_state.vista == 'dashboard':
    mostrar_dashboard()

else:
    mostrar_wizard()

