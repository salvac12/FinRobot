from flask import Flask, jsonify, send_from_directory
import os
import sys
import json

# Añadir el path para importar tus módulos existentes
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

try:
    from multi_portfolio_analyzer import ConsolidatedAnalyzer
    from config_portfolios import PORTFOLIOS
except ImportError:
    # Si estamos en el entorno de Vercel, los archivos están en el root
    sys.path.append(os.getcwd())
    from multi_portfolio_analyzer import ConsolidatedAnalyzer
    from config_portfolios import PORTFOLIOS

app = Flask(__name__)

@app.route('/api/data')
def get_data():
    try:
        analyzer = ConsolidatedAnalyzer()
        resumen = analyzer.generar_resumen_consolidado()
        return jsonify(resumen)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/')
def index():
    return send_from_directory('../', 'index.html')

if __name__ == '__main__':
    app.run(debug=True)
