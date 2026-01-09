#!/usr/bin/env python3
"""
Script para consultar a FinRobot qué pasó ayer en los sectores recomendados
"""
import sys
import os
from datetime import datetime, timedelta
from typing import Dict, List, Any
import logging

# Añadir el directorio al path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from config import ETFS_RECOMENDADOS, CATEGORIAS_ACTIVOS
from ai_advisor import get_advisor

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


def obtener_datos_ayer(ticker: str, silent: bool = False) -> Dict[str, Any]:
    """
    Obtiene los datos de mercado de ayer para un ticker usando yfinance directamente.
    
    Args:
        ticker: Símbolo del activo
        
    Returns:
        Diccionario con datos de ayer (precio, cambio, etc.)
    """
    try:
        import yfinance as yf
        
        if not silent:
            logger.info(f"    📊 Descargando datos de {ticker}...")
        ticker_obj = yf.Ticker(ticker)
        
        # Obtener datos de los últimos 5 días para asegurar que tenemos ayer
        hist = ticker_obj.history(period="5d")
        
        if hist.empty:
            if not silent:
                logger.warning(f"    ⚠️ No se encontraron datos para {ticker}")
            return None
        
        # Obtener el penúltimo día (porque el último puede ser hoy si aún está abierto el mercado)
        # O si es fin de semana, el último día disponible
        if len(hist) >= 2:
            ayer_data = hist.iloc[-2]  # Penúltimo día
            dia_anterior_data = hist.iloc[-3] if len(hist) >= 3 else hist.iloc[-2]
        else:
            ayer_data = hist.iloc[-1]
            dia_anterior_data = hist.iloc[-1]
        
        precio_ayer = ayer_data['Close']
        precio_ant = dia_anterior_data['Close']
        cambio_pct = ((precio_ayer - precio_ant) / precio_ant * 100) if precio_ant > 0 else 0
        
        # Obtener fecha
        fecha_ayer = ayer_data.name
        if hasattr(fecha_ayer, 'strftime'):
            fecha_str = fecha_ayer.strftime('%Y-%m-%d')
        else:
            fecha_str = str(fecha_ayer)[:10] if len(str(fecha_ayer)) >= 10 else str(fecha_ayer)
        
        datos_ayer = {
            'fecha': fecha_str,
            'precio': float(precio_ayer),
            'cambio_pct': float(cambio_pct),
            'volumen': int(ayer_data['Volume']) if 'Volume' in ayer_data else None,
            'ticker': ticker,
            'high': float(ayer_data.get('High', precio_ayer)),
            'low': float(ayer_data.get('Low', precio_ayer)),
            'open': float(ayer_data.get('Open', precio_ayer))
        }
        
        if not silent:
            logger.info(f"    ✅ {ticker}: ${precio_ayer:.2f} ({cambio_pct:+.2f}%) el {fecha_str}")
        return datos_ayer
        
    except Exception as e:
        if not silent:
            logger.error(f"    ❌ Error obteniendo datos de {ticker}: {e}")
        return None


def consultar_mercados_ayer(silent: bool = False) -> str:
    """
    Consulta a FinRobot qué pasó ayer en los sectores recomendados.
    
    Returns:
        Análisis en formato Markdown
    """
    if not silent:
        logger.info("🔍 Consultando mercados de ayer con FinRobot...")
    
    # 1. Sectores específicos recomendados por FinRobot
    SECTORES_ESPECIFICOS = {
        'semiconductores': {
            'nombre': 'Semiconductores',
            'activos': [
                {'ticker': 'SEMI', 'nombre': 'iShares Semiconductors', 'descripcion': 'ETF Semiconductores'},
                {'ticker': 'NVDA', 'nombre': 'NVIDIA', 'descripcion': 'Líder en chips de IA'},
                {'ticker': 'TSM', 'nombre': 'Taiwan Semiconductor', 'descripcion': 'Fabricante líder de chips'},
            ]
        },
        'defensa': {
            'nombre': 'Defensa',
            'activos': [
                {'ticker': 'ITA', 'nombre': 'iShares U.S. Aerospace & Defense', 'descripcion': 'ETF Defensa USA'},
                {'ticker': 'DFEN', 'nombre': 'VanEck Defense', 'descripcion': 'ETF Defensa Global'},
            ]
        },
        'salud_glp1': {
            'nombre': 'Salud y GLP-1',
            'activos': [
                {'ticker': 'LLY', 'nombre': 'Eli Lilly', 'descripcion': 'Líder GLP-1 y Alzheimer'},
                {'ticker': 'AMGN', 'nombre': 'Amgen', 'descripcion': 'Innovación GLP-1 (MariTide)'},
                {'ticker': 'RHHBY', 'nombre': 'Roche', 'descripcion': 'Gigante suizo, retador GLP-1'},
                {'ticker': 'VKTX', 'nombre': 'Viking Therapeutics', 'descripcion': 'Small Cap GLP-1'},
            ]
        },
        'materias_primas': {
            'nombre': 'Materias Primas',
            'activos': [
                {'ticker': 'ICOM', 'nombre': 'iShares Commodities', 'descripcion': 'ETF Materias Primas Diversificado'},
                {'ticker': 'NUKL', 'nombre': 'VanEck Uranium', 'descripcion': 'ETF Uranio'},
                {'ticker': 'DJP', 'nombre': 'iShares Commodities DJ', 'descripcion': 'Índice Commodities'},
            ]
        },
    }
    
    # 2. Obtener todos los ETFs recomendados genéricos por sector
    sectores_datos = {}
    
    # Primero, agregar sectores específicos recomendados
    for sector_key, sector_info in SECTORES_ESPECIFICOS.items():
        sector_nombre = sector_info['nombre']
        if not silent:
            logger.info(f"\n📊 Analizando sector: {sector_nombre}")
        
        datos_sector = {
            'sector': sector_nombre,
            'activos': []
        }
        
        # Obtener datos de ayer para cada activo del sector
        for activo in sector_info['activos']:
            ticker = activo['ticker']
            if not silent:
                logger.info(f"  📈 Obteniendo datos de {ticker} ({activo['nombre']})...")
            
            datos_ayer = obtener_datos_ayer(ticker)
            if datos_ayer:
                datos_ayer['nombre'] = activo['nombre']
                datos_ayer['descripcion'] = activo.get('descripcion', '')
                datos_sector['activos'].append(datos_ayer)
        
        if datos_sector['activos']:
            sectores_datos[sector_key] = datos_sector
    
    # Luego, agregar sectores genéricos de la configuración
    for sector_key, etfs in ETFS_RECOMENDADOS.items():
        sector_nombre = CATEGORIAS_ACTIVOS.get(sector_key, {}).get('nombre', sector_key)
        if not silent:
            logger.info(f"\n📊 Analizando sector: {sector_nombre}")
        
        datos_sector = {
            'sector': sector_nombre,
            'activos': []
        }
        
        # Obtener datos de ayer para cada ETF del sector
        for etf in etfs[:2]:  # Limitar a 2 ETFs por sector genérico
            ticker = etf['ticker']
            if not silent:
                logger.info(f"  📈 Obteniendo datos de {ticker} ({etf['nombre']})...")
            
            datos_ayer = obtener_datos_ayer(ticker)
            if datos_ayer:
                datos_ayer['nombre'] = etf['nombre']
                datos_ayer['descripcion'] = etf.get('descripcion', '')
                datos_sector['activos'].append(datos_ayer)
        
        if datos_sector['activos']:
            sectores_datos[sector_key] = datos_sector
    
    # 2. Usar AI Advisor (que usa GPT-4o) para analizar los datos
    advisor = get_advisor()
    
    # Formatear datos para GPT
    datos_texto = format_datos_para_gpt(sectores_datos)
    
    # Llamar a GPT a través del AI Advisor
    system_prompt = """Eres FinRobot, un sistema de IA financiera experto en análisis de mercados.
Tu tarea es analizar el comportamiento de los mercados ayer en los sectores donde se han recomendado inversiones.

Responde en español con formato Markdown claro y estructurado.
Sé específico con los datos y proporciona insights accionables."""

    user_prompt = f"""
## DATOS DE MERCADO DE AYER

A continuación tienes los datos de ayer para los activos recomendados en cada sector:

{datos_texto}

## INSTRUCCIONES

Analiza qué pasó ayer en cada uno de estos sectores PRIORITARIOS (donde se han hecho recomendaciones específicas):

1. **SEMICONDUCTORES** - Chips e IA (SEMI, NVDA, TSM)
2. **DEFENSA** - Aeroespacial y defensa (ITA, DFEN)
3. **SALUD Y GLP-1** - Farmacéuticas líderes en GLP-1 (LLY, AMGN, RHHBY, VKTX)
4. **MATERIAS PRIMAS** - Commodities y uranio (ICOM, NUKL, DJP)
5. **RENTA VARIABLE** - ETFs de acciones globales (si aplica)
6. **RENTA FIJA** - ETFs de bonos (si aplica)
7. **ORO** - ETFs de oro (si aplica)
8. **CRIPTO** - Criptomonedas (si aplica)

Para cada sector, proporciona:
- **RESUMEN**: Cómo se comportó el sector ayer (positivo/negativo/neutral)
- **PERFORMANCE**: Cambios porcentuales principales con tickers específicos
- **CONTEXTO**: Qué podría haber causado estos movimientos (noticias, datos económicos, etc.)
- **IMPLICACIONES**: Qué significa esto para las recomendaciones de inversión específicas
- **OUTLOOK**: Perspectiva a corto plazo basada en estos movimientos

**ENFÓCATE ESPECIALMENTE** en los sectores prioritarios (Semiconductores, Defensa, Salud/GLP-1, Materias Primas) ya que son las recomendaciones más específicas.

Sé conciso pero informativo. Máximo 300 palabras por sector prioritario, 150 para los genéricos.
"""

    if not silent:
        logger.info("\n🤖 Consultando a FinRobot (GPT-4o)...")
    analisis = advisor._call_gpt(system_prompt, user_prompt, max_tokens=2500)
    
    return analisis


def format_datos_para_gpt(sectores_datos: Dict) -> str:
    """
    Formatea los datos de sectores para el prompt de GPT.
    
    Args:
        sectores_datos: Diccionario con datos por sector
        
    Returns:
        String formateado con los datos
    """
    texto = ""
    
    # Ordenar sectores: primero los específicos, luego los genéricos
    sectores_especificos = ['semiconductores', 'defensa', 'salud_glp1', 'materias_primas']
    sectores_ordenados = []
    
    # Agregar sectores específicos primero
    for sector_key in sectores_especificos:
        if sector_key in sectores_datos:
            sectores_ordenados.append(sector_key)
    
    # Agregar el resto
    for sector_key in sectores_datos:
        if sector_key not in sectores_ordenados:
            sectores_ordenados.append(sector_key)
    
    for sector_key in sectores_ordenados:
        datos_sector = sectores_datos[sector_key]
        sector_nombre = datos_sector['sector']
        texto += f"\n### {sector_nombre.upper()}\n\n"
        
        # Usar 'activos' en lugar de 'etfs' para ser más genérico
        activos = datos_sector.get('activos', datos_sector.get('etfs', []))
        
        for activo_data in activos:
            texto += f"**{activo_data['nombre']}** ({activo_data['ticker']}):\n"
            texto += f"- Fecha: {activo_data.get('fecha', 'N/A')}\n"
            texto += f"- Precio: ${activo_data.get('precio', 0):.2f}\n"
            if 'cambio_pct' in activo_data:
                texto += f"- Cambio: {activo_data['cambio_pct']:+.2f}%\n"
            if 'volumen' in activo_data and activo_data['volumen']:
                texto += f"- Volumen: {activo_data['volumen']:,}\n"
            if 'descripcion' in activo_data:
                texto += f"- Descripción: {activo_data['descripcion']}\n"
            texto += "\n"
    
    return texto


def main():
    """Función principal"""
    print("\n" + "="*70)
    print("🤖 FINROBOT - Consulta de Mercados de Ayer")
    print("="*70)
    print("\nAnalizando sectores recomendados...\n")
    
    try:
        analisis = consultar_mercados_ayer()
        
        print("\n" + "="*70)
        print("📊 RESULTADO DEL ANÁLISIS DE FINROBOT")
        print("="*70)
        print("\n")
        print(analisis)
        print("\n" + "="*70)
        
        # Guardar resultado en un archivo
        reports_dir = os.path.join(os.path.dirname(__file__), 'reports')
        os.makedirs(reports_dir, exist_ok=True)
        
        fecha_str = datetime.now().strftime('%Y%m%d')
        report_path = os.path.join(reports_dir, f'mercados_ayer_{fecha_str}.md')
        
        with open(report_path, 'w', encoding='utf-8') as f:
            f.write(f"# Análisis de Mercados de Ayer - {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
            f.write(analisis)
        
        print(f"\n💾 Reporte guardado en: {report_path}\n")
        
    except Exception as e:
        logger.error(f"❌ Error en la consulta: {e}")
        import traceback
        traceback.print_exc()
        return 1
    
    return 0


if __name__ == "__main__":
    sys.exit(main())

