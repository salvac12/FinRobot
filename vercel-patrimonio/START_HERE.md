# 🚀 INICIO RÁPIDO - FinRobot Patrimonio

## ✅ Estado Actual

- ✅ Aplicación creada y configurada
- ✅ API Key de OpenAI configurada
- ✅ Listo para instalar dependencias

---

## 📋 PASO 1: Instalar Node.js (SOLO UNA VEZ)

Tienes **3 opciones** (elige la que prefieras):

### **Opción A: Descarga Directa** (MÁS FÁCIL) ⭐

1. Abre tu navegador
2. Ve a: **https://nodejs.org/**
3. Descarga la versión **LTS** (botón verde grande)
4. Ejecuta el instalador descargado
5. Siguiente → Siguiente → Instalar
6. **Cierra y abre una nueva terminal**
7. Verifica: `node --version` (debería mostrar v20.x.x o similar)

### **Opción B: Homebrew** (si sabes usarlo)

```bash
# Instalar Homebrew primero
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Luego instalar Node.js
brew install node

# Verificar
node --version
npm --version
```

### **Opción C: nvm** (para desarrolladores)

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
# Cierra y abre nueva terminal
nvm install --lts
node --version
```

---

## 🎯 PASO 2: Instalar y Ejecutar (CADA VEZ)

Una vez tengas Node.js instalado:

```bash
# 1. Ir al directorio
cd /Users/salvacarrillo/Desktop/FinRobot/vercel-patrimonio

# 2. Dar permisos al script (solo primera vez)
chmod +x setup.sh

# 3. Ejecutar setup automático
./setup.sh

# O manualmente:
npm install

# 4. Iniciar servidor
npm run dev

# 5. Abrir navegador en:
# http://localhost:3000
```

---

## 🎨 Lo que Verás

### **Tab 1: Dashboard**
- 💰 Valor total de tu portfolio: €910,216
- 📈 P&L y métricas
- 📊 Distribución Renta Variable vs Renta Fija
- ⚠️ Alertas de rebalanceo

### **Tab 2: Chat FinRobot** ⭐
- 🤖 Chat inteligente con contexto completo de tu cartera
- 💬 Preguntas en lenguaje natural
- 📊 Análisis de mercado en tiempo real
- 💡 Recomendaciones personalizadas

**Prueba estas preguntas:**
- "¿Cómo está el mercado de semiconductores?"
- "¿Es buen momento para comprar NVDA?"
- "Analiza mi plan de rebalanceo"
- "¿Qué piensas de VOOV como hedging?"

### **Tab 3: Documentación**
- 📄 Historial de conversaciones guardadas
- 💾 Exportación a Markdown

---

## ⌨️ Comandos Principales

```bash
# Iniciar servidor de desarrollo
npm run dev

# Detener servidor
Ctrl + C

# Construir para producción
npm run build

# Limpiar y reinstalar
rm -rf node_modules
npm install
```

---

## 🐛 Problemas Comunes

### "node: command not found"
➡️ **Solución**: Node.js no está instalado o no está en el PATH
- Instala Node.js con Opción A (descarga directa)
- Cierra y abre nueva terminal

### "Cannot find module..."
➡️ **Solución**: Dependencias no instaladas
```bash
cd /Users/salvacarrillo/Desktop/FinRobot/vercel-patrimonio
npm install
```

### "Port 3000 already in use"
➡️ **Solución**: Usa otro puerto
```bash
PORT=3001 npm run dev
# O mata el proceso: lsof -ti:3000 | xargs kill -9
```

### Error de API Key
➡️ **Solución**: Verifica .env.local
```bash
cat .env.local
# Debería mostrar: OPENAI_API_KEY=sk-proj-...
```

---

## ✅ Checklist de Verificación

Antes de usar la aplicación, verifica:

- [ ] Node.js instalado (`node --version` funciona)
- [ ] npm funciona (`npm --version` funciona)
- [ ] Estás en el directorio correcto (`pwd` muestra `.../vercel-patrimonio`)
- [ ] Archivo .env.local existe (`ls .env.local`)
- [ ] Dependencias instaladas (carpeta `node_modules` existe)
- [ ] Servidor corriendo (`npm run dev` sin errores)
- [ ] Navegador abierto en http://localhost:3000

---

## 🌐 PASO 3: Deploy a Vercel (DESPUÉS DE PROBAR)

Una vez funcione localmente:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login con tu cuenta PRO
vercel login

# Deploy a producción
vercel --prod
```

Vercel te dará una URL tipo:
**https://finrobot-patrimonio-salva.vercel.app**

---

## 📱 Acceso desde Móvil

Cuando el servidor esté corriendo (`npm run dev`):

1. Busca la IP local en la terminal:
   ```
   - Network: http://192.168.1.X:3000
   ```

2. En tu móvil (misma WiFi), abre esa URL

---

## 🆘 ¿Necesitas Ayuda?

1. Lee este archivo completo
2. Revisa INSTALL.md para detalles
3. Verifica los logs en la terminal
4. Revisa errores en navegador (F12 → Console)

---

## 🎉 ¡Listo!

**RESUMEN RÁPIDO:**
1. Instala Node.js desde https://nodejs.org/
2. Abre terminal nueva
3. `cd /Users/salvacarrillo/Desktop/FinRobot/vercel-patrimonio`
4. `npm install`
5. `npm run dev`
6. Abre http://localhost:3000
7. Ve al tab "Chat FinRobot"
8. ¡Haz preguntas!

---

**¿Todo funcionando? → Deploy a Vercel con `vercel --prod`** 🚀
