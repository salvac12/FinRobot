#!/bin/bash

echo "================================================"
echo "🚀 FinRobot Patrimonio - Setup Automatizado"
echo "================================================"
echo ""

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js no está instalado${NC}"
    echo ""
    echo "Por favor instala Node.js primero:"
    echo ""
    echo "Opción 1 - Homebrew (recomendado):"
    echo "  brew install node"
    echo ""
    echo "Opción 2 - Descarga directa:"
    echo "  https://nodejs.org/"
    echo ""
    exit 1
fi

echo -e "${GREEN}✅ Node.js encontrado:${NC} $(node --version)"
echo -e "${GREEN}✅ npm encontrado:${NC} $(npm --version)"
echo ""

# Verificar .env.local
if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}⚠️  .env.local no encontrado${NC}"
    echo "Creando .env.local..."
    cp .env.local.example .env.local
    echo -e "${GREEN}✅ .env.local creado${NC}"
    echo ""
    echo "⚠️  IMPORTANTE: Edita .env.local y añade tu OPENAI_API_KEY"
    echo ""
else
    echo -e "${GREEN}✅ .env.local existe${NC}"
fi

# Instalar dependencias
echo ""
echo "📦 Instalando dependencias..."
echo "   (Esto puede tardar 1-2 minutos)"
echo ""

npm install

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ Dependencias instaladas correctamente${NC}"
    echo ""
    echo "================================================"
    echo "🎉 ¡Setup completado!"
    echo "================================================"
    echo ""
    echo "Para iniciar el servidor de desarrollo:"
    echo ""
    echo -e "${YELLOW}  npm run dev${NC}"
    echo ""
    echo "Luego abre en tu navegador:"
    echo -e "${YELLOW}  http://localhost:3000${NC}"
    echo ""
else
    echo ""
    echo -e "${RED}❌ Error instalando dependencias${NC}"
    echo ""
    echo "Intenta manualmente:"
    echo "  npm install"
    echo ""
    exit 1
fi
