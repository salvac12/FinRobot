#!/bin/bash

# ═══════════════════════════════════════════════════════════════════════════════
# FINROBOT - Script para iniciar servicios
# ═══════════════════════════════════════════════════════════════════════════════

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "╔═══════════════════════════════════════════════════════════════╗"
echo "║           FINROBOT - Iniciando Servicios                      ║"
echo "╚═══════════════════════════════════════════════════════════════╝"
echo ""

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para verificar si un puerto está en uso
check_port() {
    lsof -i :$1 > /dev/null 2>&1
    return $?
}

# Función para matar proceso en un puerto
kill_port() {
    if check_port $1; then
        echo -e "${YELLOW}Puerto $1 en uso, liberando...${NC}"
        lsof -ti :$1 | xargs kill -9 2>/dev/null || true
        sleep 1
    fi
}

# Opción de línea de comandos
case "${1:-all}" in
    "price"|"prices"|"python")
        echo -e "${BLUE}Iniciando solo el servidor de precios (OpenBB)...${NC}"
        cd "$SCRIPT_DIR/mi_patrimonio"
        kill_port 8000
        python price_server.py
        ;;

    "frontend"|"next"|"web")
        echo -e "${BLUE}Iniciando solo el frontend (Next.js)...${NC}"
        cd "$SCRIPT_DIR/vercel-patrimonio"
        kill_port 3000
        npm run dev
        ;;

    "all"|"")
        echo -e "${GREEN}Iniciando ambos servicios...${NC}"
        echo ""

        # Verificar dependencias
        echo -e "${BLUE}1. Verificando dependencias...${NC}"

        if ! command -v python3 &> /dev/null; then
            echo -e "${RED}Error: Python 3 no está instalado${NC}"
            exit 1
        fi

        if ! command -v npm &> /dev/null; then
            echo -e "${RED}Error: npm no está instalado${NC}"
            exit 1
        fi

        # Liberar puertos si están en uso
        kill_port 8000
        kill_port 3000

        # Iniciar servidor de precios en background
        echo -e "${BLUE}2. Iniciando servidor de precios (puerto 8000)...${NC}"
        cd "$SCRIPT_DIR/mi_patrimonio"
        python price_server.py &
        PRICE_PID=$!
        echo -e "${GREEN}   PID: $PRICE_PID${NC}"

        # Esperar a que el servidor de precios esté listo
        echo -e "${BLUE}   Esperando a que el servidor esté listo...${NC}"
        sleep 3

        # Verificar que el servidor de precios está corriendo
        if curl -s http://localhost:8000/ > /dev/null 2>&1; then
            echo -e "${GREEN}   Servidor de precios listo${NC}"
        else
            echo -e "${YELLOW}   Servidor de precios iniciando...${NC}"
        fi

        # Iniciar frontend
        echo -e "${BLUE}3. Iniciando frontend (puerto 3000)...${NC}"
        cd "$SCRIPT_DIR/vercel-patrimonio"
        npm run dev &
        FRONTEND_PID=$!
        echo -e "${GREEN}   PID: $FRONTEND_PID${NC}"

        echo ""
        echo -e "${GREEN}═══════════════════════════════════════════════════════════════${NC}"
        echo -e "${GREEN}  Servicios iniciados correctamente${NC}"
        echo -e "${GREEN}═══════════════════════════════════════════════════════════════${NC}"
        echo ""
        echo -e "  ${BLUE}Frontend:${NC}          http://localhost:3000"
        echo -e "  ${BLUE}API Precios:${NC}       http://localhost:8000"
        echo -e "  ${BLUE}Documentación API:${NC} http://localhost:8000/docs"
        echo ""
        echo -e "  ${YELLOW}Para detener:${NC} Ctrl+C"
        echo ""

        # Esperar a que terminen los procesos
        trap "echo ''; echo 'Deteniendo servicios...'; kill $PRICE_PID $FRONTEND_PID 2>/dev/null; exit 0" SIGINT SIGTERM
        wait
        ;;

    "install"|"setup")
        echo -e "${BLUE}Instalando dependencias...${NC}"
        echo ""

        echo -e "${BLUE}1. Instalando dependencias Python...${NC}"
        cd "$SCRIPT_DIR/mi_patrimonio"
        pip install -r requirements.txt

        echo ""
        echo -e "${BLUE}2. Instalando dependencias Node.js...${NC}"
        cd "$SCRIPT_DIR/vercel-patrimonio"
        npm install

        echo ""
        echo -e "${GREEN}Dependencias instaladas correctamente${NC}"
        ;;

    "help"|"-h"|"--help")
        echo "Uso: ./start_services.sh [opción]"
        echo ""
        echo "Opciones:"
        echo "  all       Inicia ambos servicios (default)"
        echo "  price     Inicia solo el servidor de precios (Python/OpenBB)"
        echo "  frontend  Inicia solo el frontend (Next.js)"
        echo "  install   Instala todas las dependencias"
        echo "  help      Muestra esta ayuda"
        ;;

    *)
        echo -e "${RED}Opción no reconocida: $1${NC}"
        echo "Usa './start_services.sh help' para ver las opciones"
        exit 1
        ;;
esac
