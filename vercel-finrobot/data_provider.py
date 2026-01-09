"""
Proveedor de Datos de Mercado (OpenBB + Yahoo Finance)
Centraliza todas las llamadas a APIs de datos financieros.
"""
import logging
from datetime import datetime, timedelta
from typing import Dict, Optional, List
from dataclasses import dataclass

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("DataProvider")

@dataclass
class Quote:
    """Cotización de un activo"""
    ticker: str
    precio: float
    cambio_pct: float
    moneda: str
    timestamp: datetime
    nombre: Optional[str] = None
    
@dataclass
class HistoricalData:
    """Datos históricos de un activo"""
    ticker: str
    precios: List[float]
    fechas: List[datetime]
    rendimiento_pct: float
    volatilidad: float


class DataProvider:
    """
    Proveedor de datos de mercado usando OpenBB.
    Centraliza todas las llamadas a APIs de datos financieros.
    """
    
    def __init__(self):
        self.cache = {}
        self.cache_duration = timedelta(minutes=5)
        self.eur_usd_rate = 0.92  # Fallback
        self._init_openbb()
    
    def _init_openbb(self):
        """Inicializa OpenBB"""
        try:
            from openbb import obb
            self.obb = obb
            logger.info("✅ OpenBB inicializado correctamente")
        except ImportError:
            logger.error("❌ OpenBB no está instalado. Ejecuta: pip install openbb")
            self.obb = None
    
    def obtener_tipo_cambio(self) -> float:
        """
        Obtiene el tipo de cambio EUR/USD en tiempo real.
        Retorna cuántos EUR vale 1 USD.
        """
        if not self.obb:
            return self.eur_usd_rate
            
        try:
            logger.info("💱 Consultando tipo de cambio EUR/USD...")
            quote = self.obb.equity.price.quote("EURUSD=X", provider="yfinance")
            
            if quote and len(quote.results) > 0:
                q = quote.results[0]
                # EURUSD=X da cuántos USD vale 1 EUR, necesitamos el inverso
                rate = getattr(q, 'last_price', None) or getattr(q, 'prev_close', None)
                if rate:
                    self.eur_usd_rate = 1 / rate  # Invertimos para tener EUR por USD
                    logger.info(f"✅ Tipo de cambio: 1 USD = {self.eur_usd_rate:.4f} EUR")
                    
            return self.eur_usd_rate
            
        except Exception as e:
            logger.warning(f"⚠️ Error obteniendo tipo de cambio: {e}")
            return self.eur_usd_rate
    
    def obtener_cotizacion(self, ticker: str) -> Optional[Quote]:
        """
        Obtiene la cotización actual de un activo.
        
        Args:
            ticker: Símbolo del activo (ej: "AAPL", "IWDA.AS", "BTC-USD")
            
        Returns:
            Quote con precio actual o None si hay error
        """
        if not self.obb:
            return None
            
        # Verificar cache
        cache_key = f"quote_{ticker}"
        if cache_key in self.cache:
            cached, timestamp = self.cache[cache_key]
            if datetime.now() - timestamp < self.cache_duration:
                return cached
        
        try:
            logger.info(f"📊 Obteniendo cotización de {ticker}...")
            quote = self.obb.equity.price.quote(ticker, provider='yfinance')
            
            if quote and len(quote.results) > 0:
                q = quote.results[0]
                precio = getattr(q, 'last_price', None) or getattr(q, 'prev_close', None)
                cambio = getattr(q, 'change_percent', 0) or 0
                nombre = getattr(q, 'name', ticker)
                
                if precio:
                    result = Quote(
                        ticker=ticker,
                        precio=precio,
                        cambio_pct=cambio,
                        moneda='USD' if not ticker.endswith(('.AS', '.DE', '.MC', '.PA')) else 'EUR',
                        timestamp=datetime.now(),
                        nombre=nombre
                    )
                    self.cache[cache_key] = (result, datetime.now())
                    logger.info(f"✅ {ticker}: ${precio:.2f} ({cambio:+.2f}%)")
                    return result
                    
        except Exception as e:
            logger.error(f"❌ Error obteniendo {ticker}: {e}")
            
        return None
    
    def obtener_cotizaciones_batch(self, tickers: List[str]) -> Dict[str, Quote]:
        """
        Obtiene cotizaciones de múltiples activos.
        
        Args:
            tickers: Lista de símbolos
            
        Returns:
            Diccionario ticker -> Quote
        """
        resultados = {}
        for ticker in tickers:
            quote = self.obtener_cotizacion(ticker)
            if quote:
                resultados[ticker] = quote
        return resultados
    
    def obtener_historico(self, ticker: str, dias: int = 365) -> Optional[HistoricalData]:
        """
        Obtiene datos históricos de un activo.
        
        Args:
            ticker: Símbolo del activo
            dias: Número de días hacia atrás
            
        Returns:
            HistoricalData con precios y métricas
        """
        if not self.obb:
            return None
            
        try:
            end_date = datetime.now()
            start_date = end_date - timedelta(days=dias)
            
            logger.info(f"📈 Obteniendo histórico de {ticker} ({dias} días)...")
            
            hist = self.obb.equity.price.historical(
                ticker,
                start_date=start_date.strftime('%Y-%m-%d'),
                end_date=end_date.strftime('%Y-%m-%d'),
                provider='yfinance'
            )
            
            if hist and len(hist.results) > 0:
                precios = [r.close for r in hist.results if r.close]
                fechas = [r.date for r in hist.results if r.close]
                
                if len(precios) > 1:
                    # Calcular rendimiento
                    rendimiento = ((precios[-1] / precios[0]) - 1) * 100
                    
                    # Calcular volatilidad anualizada
                    import numpy as np
                    retornos = np.diff(precios) / precios[:-1]
                    volatilidad = np.std(retornos) * np.sqrt(252) * 100
                    
                    return HistoricalData(
                        ticker=ticker,
                        precios=precios,
                        fechas=fechas,
                        rendimiento_pct=rendimiento,
                        volatilidad=volatilidad
                    )
                    
        except Exception as e:
            logger.error(f"❌ Error obteniendo histórico de {ticker}: {e}")
            
        return None
    
    def convertir_a_eur(self, valor_usd: float) -> float:
        """Convierte USD a EUR usando el tipo de cambio actual"""
        return valor_usd * self.eur_usd_rate
    
    def obtener_info_mercado(self) -> Dict:
        """
        Obtiene información general del mercado.
        
        Returns:
            Diccionario con índices principales
        """
        indices = {
            'SPY': 'S&P 500',
            'QQQ': 'Nasdaq 100',
            'EWG': 'DAX (Alemania)',
            'EWQ': 'CAC 40 (Francia)',
        }
        
        info = {
            'timestamp': datetime.now().isoformat(),
            'eur_usd': self.obtener_tipo_cambio(),
            'indices': {}
        }
        
        for ticker, nombre in indices.items():
            quote = self.obtener_cotizacion(ticker)
            if quote:
                info['indices'][nombre] = {
                    'precio': quote.precio,
                    'cambio_pct': quote.cambio_pct
                }
        
        return info


# Singleton para uso global
_data_provider = None

def get_data_provider() -> DataProvider:
    """Obtiene la instancia singleton del DataProvider"""
    global _data_provider
    if _data_provider is None:
        _data_provider = DataProvider()
    return _data_provider

