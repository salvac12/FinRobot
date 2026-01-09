"""
Analizador Multi-Portfolio
Gestiona múltiples portfolios familiares y proporciona análisis consolidado.
"""
import os
import sys
import json
import logging
from datetime import datetime
from typing import Dict, List, Optional, Any

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("MultiPortfolioAnalyzer")

# Imports locales
from config_portfolios import PORTFOLIOS, get_portfolio_config
from data_provider import get_data_provider

# ═══════════════════════════════════════════════════════════════════════════════
# CATEGORÍAS DE ACTIVOS
# ═══════════════════════════════════════════════════════════════════════════════
CATEGORIAS = {
    'renta_variable': {'nombre': 'Renta Variable', 'color': '#3B82F6', 'emoji': '📈'},
    'renta_fija': {'nombre': 'Renta Fija', 'color': '#10B981', 'emoji': '🏦'},
    'oro': {'nombre': 'Oro', 'color': '#F59E0B', 'emoji': '🥇'},
    'cripto': {'nombre': 'Cripto', 'color': '#8B5CF6', 'emoji': '₿'},
    'liquidez': {'nombre': 'Liquidez', 'color': '#6B7280', 'emoji': '💵'},
}


class MultiPortfolioAnalyzer:
    """
    Analizador para un portfolio específico.
    """
    
    def __init__(self, portfolio_id: str):
        if portfolio_id not in PORTFOLIOS:
            raise ValueError(f"Portfolio '{portfolio_id}' no encontrado")
        
        self.portfolio_id = portfolio_id
        self.config = PORTFOLIOS[portfolio_id]
        # IMPORTANTE: Hacer copia profunda para no modificar la configuración original
        import copy
        self.cartera = copy.deepcopy(self.config['CARTERA'])
        self.distribucion_objetivo = self.config['DISTRIBUCION_OBJETIVO']
        self.perfil = self.config['PERFIL_INVERSOR']
        self.data_provider = get_data_provider()
        self.eur_usd_rate = 0.92
        
    def obtener_precios_openbb(self):
        """Obtiene tipo de cambio EUR/USD (NO modifica valores de cartera)"""
        logger.info(f"📊 Obteniendo tipo de cambio con OpenBB...")
        self.eur_usd_rate = self.data_provider.obtener_tipo_cambio()
        # NO actualizamos los valores de cartera - usamos los configurados
    
    def calcular_valor_cartera(self) -> Dict[str, Any]:
        """Calcula el valor actual de toda la cartera"""
        valor_total = 0
        detalle = {}
        
        for key, pos in self.cartera.items():
            valor = pos.get('valor_actual', pos.get('coste', 0))
            coste = pos.get('coste', valor)
            
            detalle[key] = {
                'nombre': pos['nombre'],
                'valor': valor,
                'coste': coste,
                'pnl': valor - coste,
                'pnl_pct': ((valor / coste) - 1) * 100 if coste > 0 else 0,
                'tipo': pos.get('tipo', 'Desconocido'),
                'cuenta': pos.get('cuenta', ''),
            }
            valor_total += valor
        
        return {
            'valor_total': valor_total,
            'detalle': detalle,
            'timestamp': datetime.now().isoformat(),
        }
    
    def calcular_distribucion(self) -> Dict[str, Any]:
        """Calcula la distribución por clase de activo"""
        valor_cartera = self.calcular_valor_cartera()
        total = valor_cartera['valor_total']
        
        if total == 0:
            return {'valor_total': 0, 'distribucion': {cat: {'valor': 0, 'pct': 0} for cat in CATEGORIAS}}
        
        rv, rf, oro, cripto, liquidez = 0, 0, 0, 0, 0
        
        for key, pos in valor_cartera['detalle'].items():
            valor = pos['valor']
            pos_config = self.cartera.get(key, {})
            tipo = pos_config.get('tipo', '')
            sector = pos_config.get('sector', '')
            nombre = pos_config.get('nombre', '').lower()
            
            # Lógica de clasificación
            if 'indexa' in key:
                # Indexa Capital tiene composición específica
                composicion = pos_config.get('composicion', {'rv': 0.6, 'rf': 0.4})
                rv += valor * composicion.get('rv', 0.6)
                rf += valor * composicion.get('rf', 0.4)
            elif tipo == 'Fondo Mixto':
                # Fondos Mixtos: usar su composición específica
                composicion = pos_config.get('composicion', {'rv': 0.5, 'rf': 0.5})
                rv += valor * composicion.get('rv', 0.5)
                rf += valor * composicion.get('rf', 0.5)
            elif tipo == 'Fondo RF' or 'RF' in tipo or 'renta fija' in tipo.lower():
                rf += valor
            elif tipo == 'Cripto' or 'cripto' in tipo.lower():
                cripto += valor
            elif tipo == 'Efectivo' or 'liquidez' in key.lower():
                liquidez += valor
            elif sector == 'Oro' or 'oro' in nombre or 'gold' in nombre:
                oro += valor
            elif tipo in ['ETF', 'Acción', 'Fondo RV'] or 'RV' in tipo:
                rv += valor
            else:
                # Por defecto, considerar como RV
                logger.warning(f"Activo '{key}' sin clasificación clara, asignado a RV")
                rv += valor
        
        distribucion = {
            'renta_variable': {'valor': rv, 'pct': rv/total*100 if total else 0},
            'renta_fija': {'valor': rf, 'pct': rf/total*100 if total else 0},
            'oro': {'valor': oro, 'pct': oro/total*100 if total else 0},
            'cripto': {'valor': cripto, 'pct': cripto/total*100 if total else 0},
            'liquidez': {'valor': liquidez, 'pct': liquidez/total*100 if total else 0},
        }
        
        return {
            'valor_total': total,
            'distribucion': distribucion,
            'timestamp': datetime.now().isoformat(),
        }
    
    def verificar_rebalanceo_necesario(self, umbral_pct: float = 5) -> Dict[str, Any]:
        """Verifica si es necesario rebalancear"""
        distribucion = self.calcular_distribucion()
        desviaciones = {}
        rebalanceo_necesario = False
        
        for clase, objetivo in self.distribucion_objetivo.items():
            actual = distribucion['distribucion'].get(clase, {}).get('pct', 0) / 100
            desviacion = (actual - objetivo) * 100
            desviaciones[clase] = {
                'actual_pct': actual * 100,
                'objetivo_pct': objetivo * 100,
                'desviacion_pct': desviacion,
            }
            if abs(desviacion) > umbral_pct:
                rebalanceo_necesario = True
        
        return {
            'rebalanceo_necesario': rebalanceo_necesario,
            'desviaciones': desviaciones,
            'umbral_pct': umbral_pct,
        }
    
    def generar_resumen(self) -> Dict[str, Any]:
        """Genera un resumen completo del portfolio"""
        logger.info(f"📧 Generando resumen para: {self.config['nombre']}")
        
        self.obtener_precios_openbb()
        valor_cartera = self.calcular_valor_cartera()
        distribucion = self.calcular_distribucion()
        rebalanceo = self.verificar_rebalanceo_necesario()
        
        return {
            'id': self.portfolio_id,
            'nombre': self.config['nombre'],
            'nombre_corto': self.config['nombre_corto'],
            'propietario': self.config['propietario'],
            'emoji': self.config['emoji'],
            'color': self.config['color'],
            'fecha': datetime.now().strftime('%Y-%m-%d'),
            'valor_total': valor_cartera['valor_total'],
            'distribucion': distribucion['distribucion'],
            'rebalanceo_necesario': rebalanceo['rebalanceo_necesario'],
            'desviaciones': rebalanceo['desviaciones'],
            'posiciones': valor_cartera['detalle'],
            'perfil': self.perfil,
            'eur_usd_rate': self.eur_usd_rate,
        }


class ConsolidatedAnalyzer:
    """
    Analizador consolidado para todos los portfolios familiares.
    """
    
    def __init__(self):
        self.portfolios = {}
        for p_id in PORTFOLIOS.keys():
            self.portfolios[p_id] = MultiPortfolioAnalyzer(p_id)
        self.eur_usd_rate = 0.92
    
    def generar_resumen_consolidado(self) -> Dict[str, Any]:
        """Genera un resumen consolidado de todos los portfolios"""
        logger.info("📊 Generando resumen consolidado familiar...")
        
        valor_total = 0
        posiciones_consolidadas = {}
        distribucion_consolidada = {cat: {'valor': 0, 'pct': 0} for cat in CATEGORIAS}
        
        resumenes_individuales = {}
        
        for p_id, analyzer in self.portfolios.items():
            resumen = analyzer.generar_resumen()
            resumenes_individuales[p_id] = resumen
            valor_total += resumen['valor_total']
            
            # Consolidar posiciones
            for key, pos in resumen['posiciones'].items():
                pos_key = f"{p_id}_{key}"
                posiciones_consolidadas[pos_key] = {
                    **pos,
                    'portfolio_id': p_id,
                    'portfolio_nombre': resumen['nombre_corto'],
                }
            
            # Consolidar distribución
            for clase, datos in resumen['distribucion'].items():
                distribucion_consolidada[clase]['valor'] += datos['valor']
        
        # Calcular porcentajes consolidados
        if valor_total > 0:
            for clase in distribucion_consolidada:
                distribucion_consolidada[clase]['pct'] = (
                    distribucion_consolidada[clase]['valor'] / valor_total * 100
                )
        
        # Actualizar tipo de cambio
        self.eur_usd_rate = list(self.portfolios.values())[0].eur_usd_rate
        
        return {
            'fecha': datetime.now().strftime('%Y-%m-%d'),
            'valor_total': valor_total,
            'num_portfolios': len(self.portfolios),
            'distribucion': distribucion_consolidada,
            'posiciones': posiciones_consolidadas,
            'resumenes_individuales': resumenes_individuales,
            'eur_usd_rate': self.eur_usd_rate,
        }
    
    def comparar_portfolios(self) -> Dict[str, Any]:
        """Compara métricas clave de cada portfolio"""
        comparativa = []
        
        for p_id, analyzer in self.portfolios.items():
            resumen = analyzer.generar_resumen()
            coste_total = sum(p['coste'] for p in resumen['posiciones'].values())
            pnl = resumen['valor_total'] - coste_total
            pnl_pct = (pnl / coste_total * 100) if coste_total > 0 else 0
            
            comparativa.append({
                'portfolio_id': p_id,
                'nombre': resumen['nombre'],
                'nombre_corto': resumen['nombre_corto'],
                'emoji': resumen['emoji'],
                'color': resumen['color'],
                'valor_total': resumen['valor_total'],
                'coste_total': coste_total,
                'pnl': pnl,
                'pnl_pct': pnl_pct,
                'num_posiciones': len(resumen['posiciones']),
            })
        
        return {'comparativa': comparativa}

