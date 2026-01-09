"""
Configuración de Portfolios Familiares - DATOS AUDITADOS
"""
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, 'data')

# ═══════════════════════════════════════════════════════════════════════════════
# PORTFOLIOS FAMILIARES
# ═══════════════════════════════════════════════════════════════════════════════
PORTFOLIOS = {
    # ═══════════════════════════════════════════════════════════════════════════
    # PORTFOLIO CARRILLO SÁNCHEZ (SALVA)
    # ═══════════════════════════════════════════════════════════════════════════
    'carrillo_sanchez': {
        'id': 'carrillo_sanchez',
        'nombre': 'Patrimonio Carrillo Sánchez',
        'nombre_corto': 'Carrillo Sánchez',
        'propietario': 'Salva',
        'emoji': '👤',
        'color': '#3B82F6',
        'db_path': os.path.join(DATA_DIR, 'patrimonio_carrillo_sanchez.db'),
        
        'CARTERA': {
            # INDEXA CAPITAL
            'indexa': {
                'nombre': 'Indexa Capital',
                'tipo': 'Fondo Indexado',
                'cuenta': 'Indexa',
                'valor_actual': 216365.02,
                'coste': 202100.79,
                'composicion': {'rv': 0.608, 'rf': 0.388, 'efectivo': 0.004},
                'moneda': 'EUR',
            },
            
            # ANDBANK
            'wf_euro_credit': {
                'nombre': 'WF Euro Credit Total Return',
                'tipo': 'Fondo RF',
                'cuenta': 'Andbank',
                'valor_actual': 306455.47,
                'coste': 287204.37,
                'moneda': 'EUR',
            },
            'myinvestor_sp500': {
                'nombre': 'MyInvestor S&P500 Equiponderado',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'valor_actual': 52565.10,
                'coste': 44790.00,
                'moneda': 'EUR',
            },
            
            # BANKINTER - ETFs y Acciones
            'brkb': {
                'nombre': 'Berkshire Hathaway',
                'ticker': 'BRK-B',
                'tipo': 'Acción',
                'cuenta': 'Bankinter',
                'titulos': 20,
                'coste': 7991.51,
                'valor_actual': 8461.90,
                'sector': 'Conglomerado',
                'moneda': 'USD',
            },
            'gldm': {
                'nombre': 'Amundi Gold',
                'ticker': 'GLD',
                'tipo': 'ETF',
                'cuenta': 'Bankinter',
                'titulos': 400,
                'coste': 11200.00,
                'valor_actual': 24782.00,
                'sector': 'Oro',
                'moneda': 'EUR',
            },
            'qdv5': {
                'nombre': 'Xtrackers MSCI India',
                'ticker': 'INDA',
                'tipo': 'ETF',
                'cuenta': 'Bankinter',
                'titulos': 1075,
                'coste': 9930.85,
                'valor_actual': 8962.28,
                'sector': 'India',
                'moneda': 'EUR',
            },
            'dfeng': {
                'nombre': 'VanEck Defense',
                'ticker': 'ITA',
                'tipo': 'ETF',
                'cuenta': 'Bankinter',
                'titulos': 250,
                'coste': 9165.75,
                'valor_actual': 13125.00,
                'sector': 'Defensa',
                'moneda': 'EUR',
            },
            'xrs2': {
                'nombre': 'Xtrackers Russell 2000',
                'ticker': 'IWM',
                'tipo': 'ETF',
                'cuenta': 'Bankinter',
                'titulos': 35,
                'coste': 11716.25,
                'valor_actual': 11135.25,
                'sector': 'Small Cap USA',
                'moneda': 'EUR',
            },
            'xaix': {
                'nombre': 'Xtrackers AI & Big Data',
                'ticker': 'BOTZ',
                'tipo': 'ETF',
                'cuenta': 'Bankinter',
                'titulos': 137,
                'coste': 16994.40,
                'valor_actual': 21043.20,
                'sector': 'AI/Tech',
                'moneda': 'EUR',
            },
            
            # CRIPTO
            'cripto': {
                'nombre': 'GDAF Cripto',
                'tipo': 'Cripto',
                'cuenta': 'GDAF',
                'valor_actual': 97321.00,
                'coste': 205000.00,
                'moneda': 'EUR',
            },
            
            # LIQUIDEZ
            'liquidez': {
                'nombre': 'Liquidez Cuenta Corriente',
                'tipo': 'Efectivo',
                'cuenta': 'Varios',
                'valor_actual': 150000.00,
                'coste': 150000.00,
                'moneda': 'EUR',
            },
        },
        
        'DISTRIBUCION_OBJETIVO': {
            'renta_variable': 0.60,
            'renta_fija': 0.25,
            'oro': 0.05,
            'cripto': 0.05,
            'liquidez': 0.05,
        },
        
        'PERFIL_INVERSOR': {
            'edad': 52,
            'horizonte_anos': 15,
            'tolerancia_riesgo': 'alta',
            'objetivo': 'crecimiento',
        },
        
        'TICKERS_SEGUIMIENTO': ['BOTZ', 'INDA', 'GLD', 'ITA', 'BRK-B', 'IWM', 'SPY', 'QQQ'],
    },
    
    # ═══════════════════════════════════════════════════════════════════════════
    # PORTFOLIO CARRILLO BARDO (MAMÁ)
    # ═══════════════════════════════════════════════════════════════════════════
    'carrillo_bardo': {
        'id': 'carrillo_bardo',
        'nombre': 'Patrimonio Carrillo Bardo',
        'nombre_corto': 'Carrillo Bardo',
        'propietario': 'Mamá',
        'emoji': '👩',
        'color': '#EC4899',
        'db_path': os.path.join(DATA_DIR, 'patrimonio_carrillo_bardo.db'),
        
        'CARTERA': {
            # INDEXA CAPITAL
            'indexa': {
                'nombre': 'Indexa Capital',
                'tipo': 'Fondo Indexado',
                'cuenta': 'Indexa',
                'valor_actual': 605101.23,
                'coste': 394731.16,
                'composicion': {'rv': 0.608, 'rf': 0.388, 'efectivo': 0.004},
                'moneda': 'EUR',
            },
            
            # ANDBANK - Fondos
            'sp500_andbank': {
                'nombre': 'S&P 500 INDEX P ACC EUR',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'titulos': 7247.507,
                'coste': 99864.96,
                'valor_actual': 109556.19,
                'moneda': 'EUR',
            },
            'gs_us_smcap_1': {
                'nombre': 'GS US SMCAP CORE EQ BASE SN US (1)',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'titulos': 3989.756,
                'coste': 153808.17,
                'valor_actual': 158013.62,
                'moneda': 'USD',
            },
            'gestion_value': {
                'nombre': 'GESTION VALUE FI ACC EUR',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'titulos': 4583.309874,
                'coste': 78800.04,
                'valor_actual': 85105.79,
                'moneda': 'EUR',
            },
            'sih_ahorro': {
                'nombre': 'SIH Ahorro FI A',
                'tipo': 'Fondo Mixto',
                'cuenta': 'Andbank',
                'titulos': 20277.70,
                'coste': 258577.41,
                'valor_actual': 286555.53,
                'composicion': {'rv': 0.30, 'rf': 0.70},
                'moneda': 'EUR',
            },
            'artificial_int': {
                'nombre': 'Artificial Intelligence R',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'titulos': 2205.557,
                'coste': 49999.98,
                'valor_actual': 60773.77,
                'moneda': 'EUR',
            },
            'biotech_fund': {
                'nombre': 'Biotechnology Fund A',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'titulos': 2258.356,
                'coste': 50000.00,
                'valor_actual': 67939.42,
                'moneda': 'EUR',
            },
            'gs_us_smcap_2': {
                'nombre': 'GS US SMCAP CORE EQ BASE SN US (2)',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'titulos': 1281.918,
                'coste': 51763.85,
                'valor_actual': 50770.14,
                'moneda': 'USD',
            },
            'ms_us_advantage': {
                'nombre': 'MS US Advantage Fund A',
                'tipo': 'Fondo RV',
                'cuenta': 'Andbank',
                'titulos': 300.688,
                'coste': 33030.58,
                'valor_actual': 45203.95,
                'moneda': 'USD',
            },
            
            # CARTESIO X - Fondo Mixto Conservador (75% RF, 25% RV)
            'cartesio_x': {
                'nombre': 'Cartesio X',
                'tipo': 'Fondo Mixto',
                'cuenta': 'Cartesio',
                'valor_actual': 428279.59,
                'coste': 300000.00,
                'composicion': {'rv': 0.25, 'rf': 0.75},
                'moneda': 'EUR',
            },
            
            # CRIPTO
            'bitcoin_mama': {
                'nombre': 'Bitcoin (BTC)',
                'tipo': 'Cripto',
                'cuenta': 'Binance',
                'valor_actual': 359919.00,
                'coste': 200000.00,
                'moneda': 'EUR',
            },
            'ethereum_mama': {
                'nombre': 'Ethereum (ETH)',
                'tipo': 'Cripto',
                'cuenta': 'Binance',
                'valor_actual': 9191.75,
                'coste': 10000.00,
                'moneda': 'EUR',
            },
        },
        
        'DISTRIBUCION_OBJETIVO': {
            'renta_variable': 0.55,
            'renta_fija': 0.30,
            'oro': 0.03,
            'cripto': 0.07,
            'liquidez': 0.05,
        },
        
        'PERFIL_INVERSOR': {
            'edad': 75,
            'horizonte_anos': 10,
            'tolerancia_riesgo': 'media-alta',
            'objetivo': 'conservacion/crecimiento',
        },
        
        'TICKERS_SEGUIMIENTO': ['BTC-USD', 'ETH-USD', 'SPY', 'QQQ'],
    },
}

# Función helper para obtener todos los portfolios
def get_all_portfolio_ids():
    return list(PORTFOLIOS.keys())

def get_portfolio_config(portfolio_id):
    return PORTFOLIOS.get(portfolio_id)

