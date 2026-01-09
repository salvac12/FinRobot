"""
Configuración central del Sistema de Gestión Patrimonial
"""
import os
import json

# ═══════════════════════════════════════════════════════════════════════════════
# RUTAS
# ═══════════════════════════════════════════════════════════════════════════════
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, 'data')
REPORTS_DIR = os.path.join(BASE_DIR, 'reports')
FINROBOT_DIR = os.path.dirname(BASE_DIR)  # ~/Desktop/FinRobot

# Crear directorios si no existen
os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(REPORTS_DIR, exist_ok=True)

# ═══════════════════════════════════════════════════════════════════════════════
# API KEYS
# ═══════════════════════════════════════════════════════════════════════════════
def get_openai_api_key():
    import os
    env_key = os.environ.get('OPENAI_API_KEY')
    if env_key:
        return env_key

    """Obtiene la API key de OpenAI desde el archivo de configuración"""
    config_path = os.path.join(FINROBOT_DIR, "OAI_CONFIG_LIST")
    try:
        with open(config_path, 'r') as f:
            config = json.load(f)
        return config[0]['api_key']
    except Exception as e:
        print(f"⚠️ Error leyendo API key: {e}")
        return None

# ═══════════════════════════════════════════════════════════════════════════════
# PERFILES DE RIESGO PREDEFINIDOS
# ═══════════════════════════════════════════════════════════════════════════════
PERFILES_RIESGO = {
    'conservador': {
        'nombre': 'Conservador',
        'descripcion': 'Prioriza la preservación del capital con crecimiento moderado',
        'distribucion': {
            'renta_variable': 0.30,
            'renta_fija': 0.50,
            'oro': 0.10,
            'cripto': 0.00,
            'liquidez': 0.10,
        },
        'volatilidad_max': 10,
    },
    'moderado': {
        'nombre': 'Moderado',
        'descripcion': 'Balance entre crecimiento y protección',
        'distribucion': {
            'renta_variable': 0.50,
            'renta_fija': 0.30,
            'oro': 0.08,
            'cripto': 0.02,
            'liquidez': 0.10,
        },
        'volatilidad_max': 15,
    },
    'agresivo': {
        'nombre': 'Agresivo',
        'descripcion': 'Maximiza el crecimiento aceptando mayor volatilidad',
        'distribucion': {
            'renta_variable': 0.70,
            'renta_fija': 0.15,
            'oro': 0.05,
            'cripto': 0.05,
            'liquidez': 0.05,
        },
        'volatilidad_max': 25,
    },
    'muy_agresivo': {
        'nombre': 'Muy Agresivo',
        'descripcion': 'Máxima exposición a activos de alto crecimiento',
        'distribucion': {
            'renta_variable': 0.75,
            'renta_fija': 0.05,
            'oro': 0.05,
            'cripto': 0.10,
            'liquidez': 0.05,
        },
        'volatilidad_max': 35,
    },
}

# ═══════════════════════════════════════════════════════════════════════════════
# CATEGORÍAS DE ACTIVOS
# ═══════════════════════════════════════════════════════════════════════════════
CATEGORIAS_ACTIVOS = {
    'renta_variable': {
        'nombre': 'Renta Variable',
        'color': '#3B82F6',  # Azul
        'emoji': '📈',
        'tipos': ['ETF', 'Acción', 'Fondo RV', 'Fondo Indexado'],
    },
    'renta_fija': {
        'nombre': 'Renta Fija',
        'color': '#10B981',  # Verde
        'emoji': '🏦',
        'tipos': ['Fondo RF', 'Bono', 'Letra'],
    },
    'oro': {
        'nombre': 'Oro',
        'color': '#F59E0B',  # Amarillo
        'emoji': '🥇',
        'tipos': ['ETF Oro', 'Oro Físico'],
    },
    'cripto': {
        'nombre': 'Criptomonedas',
        'color': '#8B5CF6',  # Púrpura
        'emoji': '₿',
        'tipos': ['Bitcoin', 'Ethereum', 'Altcoin'],
    },
    'liquidez': {
        'nombre': 'Liquidez',
        'color': '#6B7280',  # Gris
        'emoji': '💵',
        'tipos': ['Efectivo', 'Cuenta Corriente', 'Depósito'],
    },
}

# ═══════════════════════════════════════════════════════════════════════════════
# ETFs RECOMENDADOS POR CATEGORÍA
# ═══════════════════════════════════════════════════════════════════════════════
ETFS_RECOMENDADOS = {
    'renta_variable': [
        {'ticker': 'IWDA.AS', 'nombre': 'iShares MSCI World', 'descripcion': 'RV Global Desarrollados', 'ter': 0.20},
        {'ticker': 'EIMI.AS', 'nombre': 'iShares Core EM IMI', 'descripcion': 'RV Emergentes', 'ter': 0.18},
        {'ticker': 'CSPX.AS', 'nombre': 'iShares Core S&P 500', 'descripcion': 'RV USA Large Cap', 'ter': 0.07},
        {'ticker': 'QQQ', 'nombre': 'Invesco QQQ', 'descripcion': 'Nasdaq 100 Tech', 'ter': 0.20},
        {'ticker': 'IWM', 'nombre': 'iShares Russell 2000', 'descripcion': 'USA Small Cap', 'ter': 0.19},
        {'ticker': 'INDA', 'nombre': 'iShares MSCI India', 'descripcion': 'RV India', 'ter': 0.64},
    ],
    'renta_fija': [
        {'ticker': 'VGEA.DE', 'nombre': 'Vanguard EUR Gov Bond', 'descripcion': 'Bonos Gobierno Euro', 'ter': 0.07},
        {'ticker': 'IEAC.AS', 'nombre': 'iShares Core EUR Corp', 'descripcion': 'Bonos Corporativos Euro', 'ter': 0.20},
        {'ticker': 'AGGH.AS', 'nombre': 'iShares Global Aggregate', 'descripcion': 'RF Global', 'ter': 0.10},
    ],
    'oro': [
        {'ticker': 'SGLD.AS', 'nombre': 'Invesco Physical Gold', 'descripcion': 'Oro Físico', 'ter': 0.12},
        {'ticker': 'GLD', 'nombre': 'SPDR Gold Shares', 'descripcion': 'Oro Físico USA', 'ter': 0.40},
    ],
    'cripto': [
        {'ticker': 'BTC-USD', 'nombre': 'Bitcoin', 'descripcion': 'Criptomoneda Principal', 'ter': 0},
        {'ticker': 'ETH-USD', 'nombre': 'Ethereum', 'descripcion': 'Smart Contracts', 'ter': 0},
    ],
}

