# Instalación y Configuración Local

## 🔧 Paso 1: Instalar Node.js

Tienes varias opciones:

### Opción A: Homebrew (Recomendado para Mac)

```bash
# Instalar Homebrew si no lo tienes
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instalar Node.js
brew install node

# Verificar instalación
node --version
npm --version
```

### Opción B: Descarga Directa

1. Ve a https://nodejs.org/
2. Descarga la versión LTS (Long Term Support)
3. Ejecuta el instalador
4. Abre una nueva terminal y verifica:
   ```bash
   node --version
   npm --version
   ```

### Opción C: nvm (Node Version Manager)

```bash
# Instalar nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Reiniciar terminal y luego:
nvm install --lts
nvm use --lts
```

---

## 🚀 Paso 2: Configurar el Proyecto

Una vez tengas Node.js instalado:

```bash
# 1. Ir al directorio del proyecto
cd /Users/salvacarrillo/Desktop/FinRobot/vercel-patrimonio

# 2. Instalar dependencias (tarda 1-2 minutos)
npm install

# 3. Crear archivo de variables de entorno
cp .env.local.example .env.local

# 4. Editar .env.local y añadir tu API key de OpenAI
# Opción A: Con nano
nano .env.local
# Reemplaza sk-... con tu API key real
# Ctrl+X, luego Y para guardar

# Opción B: Con echo
echo "OPENAI_API_KEY=sk-TU-API-KEY-AQUI" > .env.local

# 5. Ejecutar en modo desarrollo
npm run dev

# 6. Abrir en el navegador
# http://localhost:3000
```

---

## 📋 Verificación de la API Key de OpenAI

Tu API key debería estar en:
`/Users/salvacarrillo/Desktop/FinRobot/OAI_CONFIG_LIST`

Para copiarla al proyecto:

```bash
# Extraer API key del archivo OAI_CONFIG_LIST
cd /Users/salvacarrillo/Desktop/FinRobot

# Ver el contenido
cat OAI_CONFIG_LIST

# Debería mostrar algo como:
# [
#   {
#     "model": "gpt-4o",
#     "api_key": "sk-..."
#   }
# ]

# Copiar la API key y añadirla a .env.local
cd vercel-patrimonio
echo "OPENAI_API_KEY=sk-LA-KEY-QUE-VISTE" > .env.local
```

---

## ✅ Verificar que Todo Funciona

Después de `npm run dev`, deberías ver:

```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Ready in 2.1s
```

Abre http://localhost:3000 y verás:

1. **Dashboard** con métricas de tu portfolio
2. **Tab "Chat FinRobot"** - click aquí
3. **Prueba una pregunta**: "¿Cómo está el mercado de semiconductores?"

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'openai'"
```bash
npm install openai
```

### Error: "OPENAI_API_KEY is not defined"
```bash
# Verifica que .env.local existe
ls -la .env.local

# Verifica el contenido
cat .env.local

# Debería mostrar:
# OPENAI_API_KEY=sk-...

# Si no, créalo de nuevo:
echo "OPENAI_API_KEY=tu-key-aqui" > .env.local

# Reinicia el servidor
# Ctrl+C para parar
npm run dev
```

### Error: "Port 3000 already in use"
```bash
# Opción 1: Usar otro puerto
PORT=3001 npm run dev

# Opción 2: Matar el proceso que usa 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Error al instalar dependencias
```bash
# Limpiar y reinstalar
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Comandos Útiles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar versión de producción (después de build)
npm start

# Limpiar todo y empezar de nuevo
rm -rf node_modules .next
npm install
npm run dev
```

---

## ⏭️ Siguiente Paso: Deploy a Vercel

Una vez funcione localmente, el deploy es muy simple:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login con tu cuenta PRO
vercel login

# Deploy
vercel

# Para producción
vercel --prod
```

---

## 🆘 ¿Necesitas Ayuda?

Si tienes problemas:

1. Verifica que Node.js está instalado: `node --version`
2. Verifica que npm funciona: `npm --version`
3. Verifica que la API key está en .env.local: `cat .env.local`
4. Revisa los logs en la terminal
5. Busca errores en el navegador (F12 → Console)

---

**¡Listo para probarlo! Empieza con el Paso 1 para instalar Node.js** 🚀
