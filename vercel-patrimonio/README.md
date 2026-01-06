# FinRobot Patrimonio - Plataforma de Gestión con IA

Plataforma de gestión patrimonial inteligente con chat integrado de FinRobot, construida con Next.js 14 y desplegable en Vercel.

## 🚀 Características

- ✅ **Dashboard de Portfolio**: Visualización en tiempo real de tu patrimonio
- ✅ **Chat con FinRobot**: Asesor financiero IA especializado
- ✅ **Análisis de Mercado**: Recomendaciones personalizadas
- ✅ **Guardado de Conversaciones**: Historial y documentación automática
- ✅ **Estructura Fiscal**: Optimización Sociedad vs Personal
- ✅ **Responsive Design**: Funciona en desktop y móvil

## 📦 Instalación Local

```bash
# Instalar dependencias
npm install

# Copiar archivo de variables de entorno
cp .env.local.example .env.local

# Editar .env.local y añadir tu OPENAI_API_KEY

# Ejecutar en desarrollo
npm run dev

# Abrir http://localhost:3000
```

## 🌐 Despliegue en Vercel

### Opción 1: Deploy desde CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Configurar variables de entorno en Vercel Dashboard:
# - OPENAI_API_KEY
# - Habilitar Vercel KV (Storage > Create Database > KV)
```

### Opción 2: Deploy desde GitHub

1. Push a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/TU_USUARIO/finrobot-patrimonio.git
   git push -u origin main
   ```

2. En [Vercel Dashboard](https://vercel.com):
   - Import Project
   - Conectar con tu repositorio
   - Configurar variables de entorno:
     - `OPENAI_API_KEY`: Tu API key de OpenAI
   - Deploy

3. Habilitar Vercel KV:
   - En tu proyecto Vercel
   - Storage → Create Database → KV
   - Se configurará automáticamente

## 🔐 Variables de Entorno

| Variable | Descripción | Requerido |
|----------|-------------|-----------|
| `OPENAI_API_KEY` | API Key de OpenAI | ✅ Sí |
| `KV_REST_API_URL` | Vercel KV URL | Auto (Vercel) |
| `KV_REST_API_TOKEN` | Vercel KV Token | Auto (Vercel) |

## 📁 Estructura del Proyecto

```
vercel-patrimonio/
├── app/
│   ├── api/
│   │   ├── chat/route.ts           # Endpoint chat FinRobot
│   │   └── save-conversation/route.ts  # Guardar conversaciones
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Dashboard.tsx               # Dashboard principal
│   └── ChatPanel.tsx               # Panel de chat
├── package.json
├── next.config.js
├── tailwind.config.js
└── vercel.json
```

## 🤖 Funcionalidades del Chat

El chat de FinRobot incluye:

- ✅ Análisis de mercado en tiempo real
- ✅ Recomendaciones personalizadas basadas en tu perfil
- ✅ Contexto de tu cartera actual
- ✅ Consideraciones fiscales (Sociedad vs Personal)
- ✅ Guardado automático de conversaciones
- ✅ Exportación a Markdown

### Ejemplos de Preguntas

- "¿Cómo está el mercado de semiconductores?"
- "¿Debería comprar NVDA ahora?"
- "Analiza mi distribución de cartera"
- "¿Qué opinas de rotar de BOTZ a SEMI?"
- "Dame ideas de inversión para mi perfil"

## 📊 Datos del Portfolio

Los datos actuales están hardcodeados en `components/Dashboard.tsx`. Para conectar con datos reales:

1. Crear API endpoint en `app/api/portfolio/route.ts`
2. Conectar con tu base de datos (Vercel Postgres/KV)
3. Actualizar `Dashboard.tsx` para fetch desde API

## 🎨 Personalización

### Cambiar Colores

Edita `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        500: '#0ea5e9',
        // ...
      },
    },
  },
}
```

### Modificar Contexto de FinRobot

Edita `app/api/chat/route.ts` → variable `systemContext`

## 📱 Capturas

(Añadir screenshots cuando esté desplegado)

## 🔒 Seguridad

- ✅ API Keys en variables de entorno
- ✅ No se exponen secretos en frontend
- ✅ Vercel KV para almacenamiento seguro
- ⚠️ TODO: Añadir autenticación (NextAuth.js)
- ⚠️ TODO: Rate limiting en API endpoints

## 📝 TODO

- [ ] Añadir autenticación (NextAuth.js)
- [ ] Conectar con datos reales de portfolio
- [ ] Gráficos interactivos (Recharts)
- [ ] Exportar conversaciones a PDF
- [ ] Notificaciones de rebalanceo
- [ ] Integración con brokers (Andbank/Bankinter APIs)

## 📄 Licencia

Privado - Uso personal Carrillo Bardo

## 🆘 Soporte

Para problemas o preguntas, contacta con el desarrollador.
