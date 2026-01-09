"""
Gestión de Portfolios y Análisis
Define las estructuras de datos y lógica de análisis de carteras.
"""
import json
import os
import logging
from datetime import datetime
from typing import Dict, List, Optional, Any
from dataclasses import dataclass, field, asdict

from config import DATA_DIR, CATEGORIAS_ACTIVOS, PERFILES_RIESGO
from data_provider import get_data_provider

logger = logging.getLogger("Portfolio")


@dataclass
class PerfilInversor:
    """Perfil del inversor"""
    nombre: str
    edad: int
    horizonte_anos: int
    tolerancia_riesgo: str  # conservador, moderado, agresivo, muy_agresivo
    objetivo: str  # preservacion, crecimiento_moderado, crecimiento_agresivo
    aportacion_mensual: float = 0
    restricciones: List[str] = field(default_factory=list)  # ej: ["no_cripto", "no_vender_X"]
    
    def get_distribucion_objetivo(self) -> Dict[str, float]:
        """Obtiene la distribución objetivo según el perfil de riesgo"""
        perfil = PERFILES_RIESGO.get(self.tolerancia_riesgo, PERFILES_RIESGO['moderado'])
        return perfil['distribucion']
    
    def to_dict(self) -> Dict:
        return asdict(self)
    
    @classmethod
    def from_dict(cls, data: Dict) -> 'PerfilInversor':
        return cls(**data)


@dataclass
class Posicion:
    """Una posición en el portfolio"""
    id: str
    nombre: str
    ticker: Optional[str]
    tipo: str  # ETF, Acción, Fondo RV, Fondo RF, Fondo Mixto, Cripto, Efectivo
    categoria: str  # renta_variable, renta_fija, oro, cripto, liquidez
    valor_actual: float
    coste: float
    titulos: float = 0
    moneda: str = 'EUR'
    cuenta: str = ''
    composicion: Optional[Dict[str, float]] = None  # Para fondos mixtos: {'rv': 0.25, 'rf': 0.75}
    
    @property
    def pnl(self) -> float:
        """Ganancia/Pérdida en euros"""
        return self.valor_actual - self.coste
    
    @property
    def pnl_pct(self) -> float:
        """Ganancia/Pérdida en porcentaje"""
        if self.coste == 0:
            return 0
        return ((self.valor_actual / self.coste) - 1) * 100
    
    def to_dict(self) -> Dict:
        return {
            'id': self.id,
            'nombre': self.nombre,
            'ticker': self.ticker,
            'tipo': self.tipo,
            'categoria': self.categoria,
            'valor_actual': self.valor_actual,
            'coste': self.coste,
            'titulos': self.titulos,
            'moneda': self.moneda,
            'cuenta': self.cuenta,
            'composicion': self.composicion,
        }
    
    @classmethod
    def from_dict(cls, data: Dict) -> 'Posicion':
        return cls(**data)


class Portfolio:
    """
    Representa un portfolio de inversión completo.
    Incluye perfil del inversor, posiciones y métodos de análisis.
    """
    
    def __init__(self, id: str, nombre: str, perfil: PerfilInversor):
        self.id = id
        self.nombre = nombre
        self.perfil = perfil
        self.posiciones: Dict[str, Posicion] = {}
        self.data_provider = get_data_provider()
        self.ultima_actualizacion: Optional[datetime] = None
    
    def agregar_posicion(self, posicion: Posicion):
        """Agrega una posición al portfolio"""
        self.posiciones[posicion.id] = posicion
        logger.info(f"✅ Agregada posición: {posicion.nombre} (€{posicion.valor_actual:,.0f})")
    
    def eliminar_posicion(self, posicion_id: str):
        """Elimina una posición del portfolio"""
        if posicion_id in self.posiciones:
            del self.posiciones[posicion_id]
            logger.info(f"🗑️ Eliminada posición: {posicion_id}")
    
    def actualizar_precios(self):
        """Actualiza los precios de todas las posiciones con ticker usando OpenBB"""
        logger.info(f"📊 Actualizando precios del portfolio {self.nombre}...")
        
        # Actualizar tipo de cambio
        self.data_provider.obtener_tipo_cambio()
        
        for pos_id, pos in self.posiciones.items():
            if pos.ticker:
                quote = self.data_provider.obtener_cotizacion(pos.ticker)
                if quote and pos.titulos > 0:
                    valor = quote.precio * pos.titulos
                    # Convertir a EUR si es necesario
                    if quote.moneda == 'USD':
                        valor = self.data_provider.convertir_a_eur(valor)
                    pos.valor_actual = valor
                    logger.info(f"  {pos.nombre}: €{valor:,.0f}")
        
        self.ultima_actualizacion = datetime.now()
    
    @property
    def valor_total(self) -> float:
        """Valor total del portfolio en EUR"""
        return sum(p.valor_actual for p in self.posiciones.values())
    
    @property
    def coste_total(self) -> float:
        """Coste total del portfolio en EUR"""
        return sum(p.coste for p in self.posiciones.values())
    
    @property
    def pnl_total(self) -> float:
        """Ganancia/Pérdida total en EUR"""
        return self.valor_total - self.coste_total
    
    @property
    def pnl_total_pct(self) -> float:
        """Ganancia/Pérdida total en porcentaje"""
        if self.coste_total == 0:
            return 0
        return ((self.valor_total / self.coste_total) - 1) * 100
    
    def calcular_distribucion(self) -> Dict[str, Dict[str, float]]:
        """
        Calcula la distribución actual por clase de activo.
        Tiene en cuenta la composición de fondos mixtos.
        
        Returns:
            {
                'renta_variable': {'valor': 100000, 'pct': 50.0},
                'renta_fija': {'valor': 60000, 'pct': 30.0},
                ...
            }
        """
        total = self.valor_total
        if total == 0:
            return {cat: {'valor': 0, 'pct': 0} for cat in CATEGORIAS_ACTIVOS}
        
        distribucion = {cat: 0.0 for cat in CATEGORIAS_ACTIVOS}
        
        for pos in self.posiciones.values():
            valor = pos.valor_actual
            
            # Si tiene composición (fondo mixto o indexado), dividir
            if pos.composicion:
                for cat, pct in pos.composicion.items():
                    # Mapear 'rv' -> 'renta_variable', 'rf' -> 'renta_fija'
                    cat_full = 'renta_variable' if cat == 'rv' else 'renta_fija' if cat == 'rf' else cat
                    if cat_full in distribucion:
                        distribucion[cat_full] += valor * pct
            else:
                # Asignar a la categoría directamente
                if pos.categoria in distribucion:
                    distribucion[pos.categoria] += valor
        
        # Calcular porcentajes
        return {
            cat: {
                'valor': valor,
                'pct': (valor / total * 100) if total > 0 else 0
            }
            for cat, valor in distribucion.items()
        }
    
    def calcular_desviaciones(self) -> Dict[str, Dict[str, float]]:
        """
        Calcula las desviaciones respecto a la distribución objetivo.
        
        Returns:
            {
                'renta_variable': {'actual': 45.0, 'objetivo': 60.0, 'desviacion': -15.0},
                ...
            }
        """
        distribucion_actual = self.calcular_distribucion()
        distribucion_objetivo = self.perfil.get_distribucion_objetivo()
        
        desviaciones = {}
        for categoria in CATEGORIAS_ACTIVOS:
            actual = distribucion_actual.get(categoria, {}).get('pct', 0)
            objetivo = distribucion_objetivo.get(categoria, 0) * 100
            desviaciones[categoria] = {
                'actual': actual,
                'objetivo': objetivo,
                'desviacion': actual - objetivo,
            }
        
        return desviaciones
    
    def necesita_rebalanceo(self, umbral_pct: float = 5.0) -> bool:
        """Verifica si alguna categoría está desviada más del umbral"""
        desviaciones = self.calcular_desviaciones()
        for cat, datos in desviaciones.items():
            if abs(datos['desviacion']) > umbral_pct:
                return True
        return False
    
    def generar_resumen(self) -> Dict[str, Any]:
        """Genera un resumen completo del portfolio"""
        distribucion = self.calcular_distribucion()
        desviaciones = self.calcular_desviaciones()
        
        return {
            'id': self.id,
            'nombre': self.nombre,
            'fecha': datetime.now().isoformat(),
            'valor_total': self.valor_total,
            'coste_total': self.coste_total,
            'pnl': self.pnl_total,
            'pnl_pct': self.pnl_total_pct,
            'num_posiciones': len(self.posiciones),
            'distribucion': distribucion,
            'desviaciones': desviaciones,
            'necesita_rebalanceo': self.necesita_rebalanceo(),
            'perfil': self.perfil.to_dict(),
            'posiciones': {k: v.to_dict() for k, v in self.posiciones.items()},
            'eur_usd': self.data_provider.eur_usd_rate,
            'ultima_actualizacion': self.ultima_actualizacion.isoformat() if self.ultima_actualizacion else None,
        }
    
    def guardar(self):
        """Guarda el portfolio en un archivo JSON"""
        filepath = os.path.join(DATA_DIR, f'portfolio_{self.id}.json')
        data = {
            'id': self.id,
            'nombre': self.nombre,
            'perfil': self.perfil.to_dict(),
            'posiciones': {k: v.to_dict() for k, v in self.posiciones.items()},
        }
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        logger.info(f"💾 Portfolio guardado: {filepath}")
    
    @classmethod
    def cargar(cls, portfolio_id: str) -> Optional['Portfolio']:
        """Carga un portfolio desde archivo JSON"""
        filepath = os.path.join(DATA_DIR, f'portfolio_{portfolio_id}.json')
        if not os.path.exists(filepath):
            return None
        
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            perfil = PerfilInversor.from_dict(data['perfil'])
            portfolio = cls(data['id'], data['nombre'], perfil)
            
            for pos_data in data.get('posiciones', {}).values():
                posicion = Posicion.from_dict(pos_data)
                portfolio.agregar_posicion(posicion)
            
            logger.info(f"📂 Portfolio cargado: {portfolio.nombre}")
            return portfolio
            
        except Exception as e:
            logger.error(f"❌ Error cargando portfolio: {e}")
            return None


def listar_portfolios() -> List[str]:
    """Lista los IDs de portfolios guardados"""
    portfolios = []
    for f in os.listdir(DATA_DIR):
        if f.startswith('portfolio_') and f.endswith('.json'):
            portfolio_id = f.replace('portfolio_', '').replace('.json', '')
            portfolios.append(portfolio_id)
    return portfolios

