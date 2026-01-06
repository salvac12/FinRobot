#!/bin/bash

# ═══════════════════════════════════════════════════════════════════════════
# FINROBOT PATRIMONIO - COMANDOS EXACTOS PARA EJECUTAR
# ═══════════════════════════════════════════════════════════════════════════

echo "════════════════════════════════════════════════════════════════"
echo "  🚀 FinRobot Patrimonio - Guía de Comandos"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "📍 Ubicación del proyecto:"
echo "   /Users/salvacarrillo/Desktop/FinRobot/vercel-patrimonio/"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""

# ═══════════════════════════════════════════════════════════════════════════
# PASO 1: VERIFICAR NODE.JS
# ═══════════════════════════════════════════════════════════════════════════

echo "📋 PASO 1: Verificar si Node.js está instalado"
echo ""
echo "Ejecuta este comando:"
echo ""
echo "  node --version"
echo ""
echo "Si ves algo como 'v20.x.x' → ✅ INSTALADO"
echo "Si ves 'command not found' → ❌ NO INSTALADO"
echo ""

if command -v node &> /dev/null; then
    echo "✅ Node.js ESTÁ instalado: $(node --version)"
    echo "✅ npm ESTÁ instalado: $(npm --version)"
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    echo ""
    echo "🎯 Salta al PASO 2"
    echo ""
else
    echo "❌ Node.js NO está instalado"
    echo ""
    echo "Para instalarlo:"
    echo ""
    echo "1. Abre navegador → https://nodejs.org/"
    echo "2. Descarga versión LTS (botón verde)"
    echo "3. Ejecuta instalador"
    echo "4. Cierra terminal y abre una NUEVA"
    echo "5. Ejecuta de nuevo: node --version"
    echo ""
    echo "════════════════════════════════════════════════════════════════"
    exit 1
fi

# ═══════════════════════════════════════════════════════════════════════════
# PASO 2: INSTALAR DEPENDENCIAS
# ═══════════════════════════════════════════════════════════════════════════

echo "📋 PASO 2: Instalar dependencias del proyecto"
echo ""
echo "Copia y pega estos comandos UNO POR UNO:"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "# Ir al directorio del proyecto"
echo "cd /Users/salvacarrillo/Desktop/FinRobot/vercel-patrimonio"
echo ""
echo "# Instalar dependencias (tarda 1-2 minutos)"
echo "npm install"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""

# ═══════════════════════════════════════════════════════════════════════════
# PASO 3: INICIAR SERVIDOR
# ═══════════════════════════════════════════════════════════════════════════

echo "📋 PASO 3: Iniciar servidor de desarrollo"
echo ""
echo "Después de que npm install termine:"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "# Iniciar servidor"
echo "npm run dev"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "Verás algo como:"
echo ""
echo "  ▲ Next.js 14.0.4"
echo "  - Local:    http://localhost:3000"
echo "  ✓ Ready in 2.1s"
echo ""
echo "Abre tu navegador en: http://localhost:3000"
echo ""

# ═══════════════════════════════════════════════════════════════════════════
# RESUMEN COMANDOS
# ═══════════════════════════════════════════════════════════════════════════

echo "════════════════════════════════════════════════════════════════"
echo "  📝 RESUMEN - Copia Todo Esto"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "# 1. Verificar Node.js"
echo "node --version"
echo ""
echo "# 2. Ir al proyecto"
echo "cd /Users/salvacarrillo/Desktop/FinRobot/vercel-patrimonio"
echo ""
echo "# 3. Instalar (solo primera vez)"
echo "npm install"
echo ""
echo "# 4. Iniciar servidor"
echo "npm run dev"
echo ""
echo "# 5. Abrir navegador"
echo "# http://localhost:3000"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""

# ═══════════════════════════════════════════════════════════════════════════
# DEPLOY A VERCEL
# ═══════════════════════════════════════════════════════════════════════════

echo "════════════════════════════════════════════════════════════════"
echo "  🌐 DESPUÉS: Deploy a Vercel PRO"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "Cuando funcione localmente:"
echo ""
echo "# 1. Instalar Vercel CLI (solo una vez)"
echo "npm i -g vercel"
echo ""
echo "# 2. Login con tu cuenta PRO"
echo "vercel login"
echo ""
echo "# 3. Deploy a producción"
echo "vercel --prod"
echo ""
echo "# 4. En Vercel Dashboard:"
echo "#    - Settings → Environment Variables"
echo "#    - Add: OPENAI_API_KEY = (tu key)"
echo "#    - Storage → Create KV Database"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""

# ═══════════════════════════════════════════════════════════════════════════
# SOLUCIÓN DE PROBLEMAS
# ═══════════════════════════════════════════════════════════════════════════

echo "════════════════════════════════════════════════════════════════"
echo "  🔧 Solución de Problemas"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "PROBLEMA: 'node: command not found'"
echo "SOLUCIÓN: Instala Node.js desde https://nodejs.org/"
echo ""
echo "PROBLEMA: 'Cannot find module...'"
echo "SOLUCIÓN: npm install"
echo ""
echo "PROBLEMA: 'Port 3000 already in use'"
echo "SOLUCIÓN: PORT=3001 npm run dev"
echo ""
echo "PROBLEMA: Error de API Key"
echo "SOLUCIÓN: cat .env.local (verifica que existe)"
echo ""
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "✅ ¡Todo listo! Empieza con el PASO 1"
echo ""
