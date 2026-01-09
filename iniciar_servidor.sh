#!/bin/bash

# Configuración
APP_FILE="/Users/salvacarrillo/Desktop/FinRobot/mi_patrimonio/app_familia.py"
PORT=8501
LOG_FILE="/Users/salvacarrillo/Desktop/FinRobot/servidor_dashboard.log"
CONDA_ENV="/usr/local/Caskroom/miniconda/base/envs/finrobot/bin/python3.10"

echo "----------------------------------------------------"
echo "🚀 Iniciando Servidor Local FinRobot - $(date)"
echo "----------------------------------------------------"

# 1. Limpiar procesos antiguos
echo "🧹 Limpiando procesos antiguos..."
pkill -f "streamlit run" 2>/dev/null
pkill -f "cloudflared tunnel" 2>/dev/null
sleep 2

# 2. Iniciar Streamlit en segundo plano
echo "📊 Iniciando Dashboard Streamlit..."
$CONDA_ENV -m streamlit run "$APP_FILE" \
    --server.port $PORT \
    --server.headless true \
    --browser.gatherUsageStats false > "$LOG_FILE" 2>&1 &

# Esperar a que Streamlit arranque
sleep 5

# 3. Iniciar Túnel de Cloudflare
echo "🌐 Abriendo acceso exterior seguro con Cloudflare..."
cloudflared tunnel --protocol http2 --url "http://localhost:$PORT" > "$LOG_FILE" 2>&1 &

echo "✅ Servidor iniciado correctamente."
echo "⏳ Generando URL pública (esto puede tardar 10-20 segundos)..."

# Buscar la URL en el log
for i in {1..20}; do
    URL=$(grep -o 'https://[-a-z0-9.]*\.trycloudflare.com' "$LOG_FILE" | head -n 1)
    if [ ! -z "$URL" ]; then
        echo ""
        echo "===================================================="
        echo "🌍 TU DASHBOARD ESTÁ DISPONIBLE EN:"
        echo "🔗 $URL"
        echo "===================================================="
        echo ""
        exit 0
    fi
    sleep 2
done

echo "⚠️ No se pudo obtener la URL automáticamente. Revisa $LOG_FILE"

