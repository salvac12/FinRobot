"""
Analizador de Riesgo de Portfolio
Calcula métricas de riesgo: Sharpe Ratio, Volatilidad, Max Drawdown, etc.
"""
import numpy as np
from typing import Dict, List, Any, Optional
from dataclasses import dataclass
from datetime import datetime
import logging

logger = logging.getLogger("RiskAnalyzer")


@dataclass
class RiskMetrics:
    """Métricas de riesgo de un portfolio"""
    volatilidad_anual: float  # Desviación estándar anualizada (%)
    sharpe_ratio: float  # (Rendimiento - Tasa libre riesgo) / Volatilidad
    max_drawdown: float  # Máxima caída desde máximo (%)
    beta: float  # Sensibilidad al mercado
    var_95: float  # Value at Risk al 95% (%)
    concentracion_top3: float  # % del portfolio en las 3 mayores posiciones
    score_riesgo: int  # 1-10 (1=muy bajo, 10=muy alto)
    categoria_riesgo: str  # "Bajo", "Moderado", "Alto", "Muy Alto"
    
    def to_dict(self) -> Dict:
        return {
            'volatilidad_anual': self.volatilidad_anual,
            'sharpe_ratio': self.sharpe_ratio,
            'max_drawdown': self.max_drawdown,
            'beta': self.beta,
            'var_95': self.var_95,
            'concentracion_top3': self.concentracion_top3,
            'score_riesgo': self.score_riesgo,
            'categoria_riesgo': self.categoria_riesgo,
        }


class RiskAnalyzer:
    """
    Analizador de riesgo para portfolios.
    Calcula métricas estándar de la industria.
    """
    
    # Volatilidad típica por clase de activo (anualizada)
    VOLATILIDAD_CLASE = {
        'renta_variable': 18.0,
        'renta_fija': 5.0,
        'oro': 15.0,
        'cripto': 60.0,
        'liquidez': 0.5,
    }
    
    # Beta típico por clase de activo
    BETA_CLASE = {
        'renta_variable': 1.0,
        'renta_fija': 0.1,
        'oro': 0.0,
        'cripto': 1.5,
        'liquidez': 0.0,
    }
    
    TASA_LIBRE_RIESGO = 3.5  # % anual (aproximado BCE)
    
    def __init__(self):
        pass
    
    def calcular_metricas(self, 
                          distribucion: Dict[str, Dict],
                          posiciones: Dict[str, Dict],
                          rendimiento_ytd: float = 0) -> RiskMetrics:
        """
        Calcula métricas de riesgo basadas en la distribución y posiciones.
        
        Args:
            distribucion: {'renta_variable': {'valor': X, 'pct': Y}, ...}
            posiciones: {key: {'valor': X, 'nombre': Y, ...}, ...}
            rendimiento_ytd: Rendimiento del año en curso (%)
            
        Returns:
            RiskMetrics con todas las métricas calculadas
        """
        # 1. Calcular volatilidad ponderada del portfolio
        volatilidad = self._calcular_volatilidad_portfolio(distribucion)
        
        # 2. Calcular Sharpe Ratio
        sharpe = self._calcular_sharpe(rendimiento_ytd, volatilidad)
        
        # 3. Calcular Beta ponderado
        beta = self._calcular_beta_portfolio(distribucion)
        
        # 4. Calcular VaR 95%
        var_95 = self._calcular_var(volatilidad)
        
        # 5. Calcular concentración
        concentracion = self._calcular_concentracion(posiciones)
        
        # 6. Estimar Max Drawdown basado en volatilidad
        max_drawdown = self._estimar_max_drawdown(volatilidad, beta)
        
        # 7. Calcular score de riesgo
        score, categoria = self._calcular_score_riesgo(volatilidad, beta, concentracion)
        
        return RiskMetrics(
            volatilidad_anual=round(volatilidad, 2),
            sharpe_ratio=round(sharpe, 2),
            max_drawdown=round(max_drawdown, 2),
            beta=round(beta, 2),
            var_95=round(var_95, 2),
            concentracion_top3=round(concentracion, 2),
            score_riesgo=score,
            categoria_riesgo=categoria,
        )
    
    def _calcular_volatilidad_portfolio(self, distribucion: Dict) -> float:
        """Calcula la volatilidad ponderada del portfolio"""
        volatilidad_cuadrada = 0
        
        for clase, datos in distribucion.items():
            peso = datos.get('pct', 0) / 100  # Convertir a decimal
            vol_clase = self.VOLATILIDAD_CLASE.get(clase, 15.0)
            # Simplificación: sumamos varianzas (asumimos correlación parcial)
            volatilidad_cuadrada += (peso * vol_clase) ** 2
        
        # Añadir factor de correlación aproximado (0.5 entre activos)
        volatilidad = np.sqrt(volatilidad_cuadrada) * 1.3
        
        return volatilidad
    
    def _calcular_sharpe(self, rendimiento: float, volatilidad: float) -> float:
        """Calcula el Sharpe Ratio"""
        if volatilidad <= 0:
            return 0
        return (rendimiento - self.TASA_LIBRE_RIESGO) / volatilidad
    
    def _calcular_beta_portfolio(self, distribucion: Dict) -> float:
        """Calcula el beta ponderado del portfolio"""
        beta_total = 0
        
        for clase, datos in distribucion.items():
            peso = datos.get('pct', 0) / 100
            beta_clase = self.BETA_CLASE.get(clase, 1.0)
            beta_total += peso * beta_clase
        
        return beta_total
    
    def _calcular_var(self, volatilidad: float, confianza: float = 0.95) -> float:
        """Calcula Value at Risk"""
        # VaR paramétrico con distribución normal
        z_score = 1.645  # Para 95% de confianza
        var_diario = volatilidad / np.sqrt(252)  # Volatilidad diaria
        var_95 = var_diario * z_score
        return var_95
    
    def _calcular_concentracion(self, posiciones: Dict) -> float:
        """Calcula el % concentrado en las 3 mayores posiciones"""
        if not posiciones:
            return 0
        
        valores = [p.get('valor', 0) for p in posiciones.values()]
        total = sum(valores)
        
        if total <= 0:
            return 0
        
        # Top 3 posiciones
        top3 = sorted(valores, reverse=True)[:3]
        concentracion = sum(top3) / total * 100
        
        return concentracion
    
    def _estimar_max_drawdown(self, volatilidad: float, beta: float) -> float:
        """Estima el max drawdown esperado basado en volatilidad histórica"""
        # Regla empírica: Max Drawdown ≈ 3-5x volatilidad mensual
        # Ajustado por beta
        vol_mensual = volatilidad / np.sqrt(12)
        max_dd = vol_mensual * 4 * (0.5 + 0.5 * beta)
        return min(max_dd, 80)  # Cap en 80%
    
    def _calcular_score_riesgo(self, volatilidad: float, beta: float, 
                                concentracion: float) -> tuple:
        """Calcula un score de riesgo 1-10 y categoría"""
        # Ponderación: 50% volatilidad, 30% beta, 20% concentración
        score_vol = min(volatilidad / 5, 10)  # 50% vol = score 10
        score_beta = min(beta * 5, 10)  # Beta 2 = score 10
        score_conc = min(concentracion / 10, 10)  # 100% conc = score 10
        
        score_total = score_vol * 0.5 + score_beta * 0.3 + score_conc * 0.2
        score = max(1, min(10, round(score_total)))
        
        if score <= 3:
            categoria = "Bajo"
        elif score <= 5:
            categoria = "Moderado"
        elif score <= 7:
            categoria = "Alto"
        else:
            categoria = "Muy Alto"
        
        return score, categoria
    
    def generar_informe_riesgo(self, metricas: RiskMetrics, nombre_portfolio: str) -> str:
        """Genera un informe de riesgo en formato Markdown"""
        emoji_riesgo = {
            "Bajo": "🟢",
            "Moderado": "🟡", 
            "Alto": "🟠",
            "Muy Alto": "🔴"
        }
        
        emoji = emoji_riesgo.get(metricas.categoria_riesgo, "⚪")
        
        informe = f"""
## 📊 Análisis de Riesgo - {nombre_portfolio}

### Resumen
| Métrica | Valor | Interpretación |
|---------|-------|----------------|
| **Score de Riesgo** | {metricas.score_riesgo}/10 {emoji} | {metricas.categoria_riesgo} |
| **Volatilidad Anual** | {metricas.volatilidad_anual:.1f}% | {'Baja' if metricas.volatilidad_anual < 10 else 'Media' if metricas.volatilidad_anual < 20 else 'Alta'} |
| **Sharpe Ratio** | {metricas.sharpe_ratio:.2f} | {'Excelente' if metricas.sharpe_ratio > 1 else 'Bueno' if metricas.sharpe_ratio > 0.5 else 'Mejorable' if metricas.sharpe_ratio > 0 else 'Negativo'} |
| **Beta** | {metricas.beta:.2f} | {'Defensivo' if metricas.beta < 0.8 else 'Neutral' if metricas.beta < 1.2 else 'Agresivo'} |
| **VaR 95% (diario)** | {metricas.var_95:.2f}% | Pérdida máxima esperada en 1 día (95% confianza) |
| **Max Drawdown Est.** | {metricas.max_drawdown:.1f}% | Caída máxima esperada desde máximos |
| **Concentración Top 3** | {metricas.concentracion_top3:.1f}% | {'Diversificado' if metricas.concentracion_top3 < 50 else 'Concentrado' if metricas.concentracion_top3 < 70 else 'Muy Concentrado'} |

### Interpretación

"""
        if metricas.score_riesgo <= 3:
            informe += """
✅ **Portfolio Conservador**: Bajo riesgo de pérdidas significativas. 
Adecuado para inversores con baja tolerancia al riesgo o horizonte corto.
"""
        elif metricas.score_riesgo <= 5:
            informe += """
🟡 **Portfolio Equilibrado**: Riesgo moderado con potencial de crecimiento razonable.
Adecuado para la mayoría de inversores con horizonte medio-largo.
"""
        elif metricas.score_riesgo <= 7:
            informe += """
🟠 **Portfolio Agresivo**: Mayor exposición a volatilidad y posibles pérdidas.
Adecuado para inversores con alta tolerancia y horizonte largo (+10 años).
"""
        else:
            informe += """
🔴 **Portfolio Muy Agresivo**: Alto riesgo de pérdidas significativas.
Solo recomendado para inversores experimentados con capital que pueden permitirse perder.
"""
        
        return informe


# Singleton
_risk_analyzer = None

def get_risk_analyzer() -> RiskAnalyzer:
    """Obtiene la instancia singleton del RiskAnalyzer"""
    global _risk_analyzer
    if _risk_analyzer is None:
        _risk_analyzer = RiskAnalyzer()
    return _risk_analyzer

