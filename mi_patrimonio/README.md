# 🏠 Sistema de Gestión Patrimonial Familiar

Dashboard interactivo para gestión de portfolios de inversión con análisis IA usando **FinRobot** + **OpenBB** + **GPT-4o**.

---

## 📋 Índice

1. [Requisitos Previos](#requisitos-previos)
2. [Instalación Rápida](#instalación-rápida)
3. [Configuración de API Keys](#configuración-de-api-keys)
4. [Ejecutar el Dashboard](#ejecutar-el-dashboard)
5. [Estructura del Proyecto](#estructura-del-proyecto)
6. [Funcionalidades](#funcionalidades)
7. [Portfolios Configurados](#portfolios-configurados)
8. [Troubleshooting](#troubleshooting)

---

## 🔧 Requisitos Previos

- **macOS** con Miniconda/Anaconda instalado
- **Python 3.10+**
- Cuentas con API keys de:
  - OpenAI (GPT-4o)
  - FinnHub (gratis)
  - Financial Modeling Prep (FMP)

---

## 🚀 Instalación Rápida

### 1. Activar el entorno Conda

```bash
# Desde cualquier terminal
conda activate finrobot
```

Si el entorno no existe, créalo:

```bash
conda create -n finrobot python=3.10 -y
conda activate finrobot
```

### 2. Instalar dependencias

```bash
cd ~/Desktop/FinRobot
pip install -r requirements.txt
```

Si no existe `requirements.txt`, instala manualmente:

```bash
pip install streamlit plotly pandas numpy openbb yfinance autogen-agentchat openai finnhub-python
```

### 3. Verificar instalación

```bash
cd ~/Desktop/FinRobot/mi_patrimonio
python -c "from app_familia import *; print('✅ Todo OK')"
```

---

## 🔑 Configuración de API Keys

### Archivo: `~/Desktop/FinRobot/OAI_CONFIG_LIST`

```json
[
    {
        "model": "gpt-4o",
        "api_key": "sk-proj-TU_API_KEY_DE_OPENAI"
    }
]
```

### Archivo: `~/Desktop/FinRobot/config_api_keys`

```json
{
    "FINNHUB_API_KEY": "TU_API_KEY_FINNHUB",
    "FMP_API_KEY": "TU_API_KEY_FMP",
    "SEC_API_KEY": "TU_API_KEY_SEC"
}
```

> ⚠️ **IMPORTANTE**: Estos archivos contienen claves sensibles. No los subas a Git.

---

## ▶️ Ejecutar el Dashboard

### Opción 1: Comando directo

```bash
cd ~/Desktop/FinRobot/mi_patrimonio
conda activate finrobot
streamlit run app_familia.py --server.port 8501
```

### Opción 2: Script de inicio (recomendado)

Crea un archivo `start.sh`:

```bash
#!/bin/bash
cd ~/Desktop/FinRobot/mi_patrimonio
source /usr/local/Caskroom/miniconda/base/etc/profile.d/conda.sh
conda activate finrobot
streamlit run app_familia.py --server.port 8501 --server.headless true
```

Hazlo ejecutable y úsalo:

```bash
chmod +x start.sh
./start.sh
```

### Acceder al Dashboard

Abre en el navegador: **http://localhost:8501**

---

## 📁 Estructura del Proyecto

```
~/Desktop/FinRobot/
├── OAI_CONFIG_LIST          # API key de OpenAI
├── config_api_keys          # API keys de FinnHub, FMP, SEC
├── requirements.txt         # Dependencias Python
│
├── finrobot/                # Librería FinRobot (agentes IA)
│   ├── agents/              # Agentes: Market_Analyst, Financial_Analyst
│   ├── data_source/         # FinnHub, YFinance, FMP utils
│   └── functional/          # Herramientas: backtesting, RAG
│
└── mi_patrimonio/           # 🏠 TU SISTEMA DE GESTIÓN
    ├── app_familia.py       # Dashboard principal Streamlit
    ├── config.py            # Configuración general
    ├── config_portfolios.py # Datos de los portfolios familiares
    ├── multi_portfolio_analyzer.py  # Análisis de portfolios
    ├── ai_advisor.py        # Asesor IA básico
    ├── finrobot_agents.py   # Integración con agentes FinRobot
    ├── data_provider.py     # Proveedor de datos (OpenBB)
    ├── risk_analyzer.py     # Análisis de riesgo (Sharpe, VaR, etc.)
    └── data/                # Datos locales (DBs SQLite)
```

---

## 🎯 Funcionalidades

### Dashboard Principal

| Pestaña | Descripción |
|---------|-------------|
| **📊 Dashboard** | Resumen general, valor total, P&L |
| **📈 Distribución** | Gráficos de distribución por clase de activo |
| **⚠️ Análisis Riesgo** | Sharpe Ratio, Volatilidad, VaR, Max Drawdown |
| **🤖 FinRobot IA** | Análisis y rebalanceo con IA |
| **📋 Comparativa** | Comparación entre portfolios |

### FinRobot IA

- **📊 Análisis de Mercado**: Consulta FinnHub para obtener datos de tus activos
- **💡 Ideas de Inversión**: Genera ideas basadas en datos de mercado actuales
- **🚀 Plan de Rebalanceo**: Plan personalizado considerando tu perfil y el mercado

### Vistas Disponibles

- **Patrimonio Conjunto**: Vista consolidada de todos los portfolios
- **Carrillo Sánchez**: Portfolio individual (Salva)
- **Carrillo Bardo**: Portfolio individual (Mamá)

---

## 👥 Portfolios Configurados

### Carrillo Sánchez (Salva)

| Campo | Valor |
|-------|-------|
| Perfil | Agresivo |
| Edad | 52 años |
| Horizonte | 15 años |
| Objetivo | Crecimiento |

**Posiciones principales:**
- Indexa Capital (Fondo Indexado)
- WF Euro Credit (RF)
- MyInvestor S&P500 (RV)
- ETFs: Oro, India, Defensa, AI, Russell 2000
- Cripto (GDAF)

### Carrillo Bardo (Mamá)

| Campo | Valor |
|-------|-------|
| Perfil | Moderado |
| Edad | 75 años |
| Horizonte | 5 años |
| Objetivo | Preservación + Crecimiento moderado |

**Posiciones principales:**
- Indexa Capital
- Andbank Megatendencias
- Cartesio X
- Bitcoin + Ethereum

---

## 🛠️ Troubleshooting

### Error: "No module named 'streamlit'"

```bash
conda activate finrobot
pip install streamlit
```

### Error: "FINNHUB_API_KEY not set"

Verifica que existe `~/Desktop/FinRobot/config_api_keys` con la estructura correcta.

### El dashboard no carga

1. Verifica que el puerto 8501 esté libre:
   ```bash
   lsof -i :8501
   ```

2. Mata procesos anteriores:
   ```bash
   pkill -f streamlit
   ```

3. Reinicia:
   ```bash
   streamlit run app_familia.py --server.port 8501
   ```

### Error de OpenBB

```bash
pip install openbb --upgrade
```

### Ver logs en tiempo real

```bash
tail -f /tmp/streamlit.log
```

---

## 📝 Modificar Portfolios

Edita `config_portfolios.py` para:

- Añadir/eliminar posiciones
- Cambiar valores actuales
- Modificar distribución objetivo
- Ajustar perfil del inversor

Ejemplo para añadir una posición:

```python
'nuevo_etf': {
    'nombre': 'iShares MSCI World',
    'ticker': 'IWDA.AS',
    'tipo': 'ETF',
    'cuenta': 'Bankinter',
    'titulos': 100,
    'coste': 5000.00,
    'valor_actual': 5500.00,
    'moneda': 'EUR',
},
```

---

## 🔄 Sincronización iCloud

El proyecto está en `~/Desktop/FinRobot/`. Si tu Desktop sincroniza con iCloud:

1. Los archivos se sincronizarán automáticamente
2. En el otro Mac, activa el entorno:
   ```bash
   conda activate finrobot
   ```
3. Instala dependencias si es necesario:
   ```bash
   cd ~/Desktop/FinRobot && pip install -r requirements.txt
   ```
4. Ejecuta el dashboard:
   ```bash
   cd ~/Desktop/FinRobot/mi_patrimonio
   streamlit run app_familia.py
   ```

---

## 📞 Comandos Útiles

```bash
# Activar entorno
conda activate finrobot

# Ir al proyecto
cd ~/Desktop/FinRobot/mi_patrimonio

# Iniciar dashboard
streamlit run app_familia.py --server.port 8501

# Matar dashboard
pkill -f streamlit

# Ver logs
tail -f /tmp/streamlit.log

# Test rápido de FinRobot
python -c "from finrobot_agents import get_finrobot_advisor; print('✅ FinRobot OK')"
```

---

## 📅 Última actualización

**27 de Diciembre de 2024**

- ✅ Integración con agentes reales de FinRobot (Market_Analyst, Financial_Analyst)
- ✅ Datos de mercado vía FinnHub + YFinance
- ✅ Análisis de riesgo completo (Sharpe, VaR, Drawdown)
- ✅ Multi-portfolio familiar
- ✅ Rebalanceo con contexto de mercado

---

*Desarrollado con FinRobot + OpenBB + Streamlit + GPT-4o*

