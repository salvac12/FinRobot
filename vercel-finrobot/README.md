# Despliegue de FinRobot en Vercel

He preparado esta carpeta siguiendo la estructura del proyecto **Freqtrade** que usaste ayer.

### 🚀 Pasos para desplegar:

1. **Abrir Terminal** y navegar a esta carpeta:
   ```bash
   cd /Users/salvacarrillo/Desktop/FinRobot/vercel-finrobot
   ```

2. **Ejecutar Vercel** (tal como ayer):
   ```bash
   vercel
   ```

3. **Configurar Variables de Entorno** (necesarias para el cerebro de FinRobot):
   ```bash
   vercel env add OPENAI_API_KEY
   # Introduce tu clave de OpenAI
   ```

4. **Desplegar a Producción**:
   ```bash
   vercel --prod
   ```

---

### ⚠️ Nota Importante:
A diferencia del dashboard de Freqtrade (que era HTML/JS), FinRobot usa **Streamlit (Python)**. 
Si Vercel te da errores de memoria o timeout, la opción recomendada para Python es **Streamlit Cloud** (es el "Vercel" oficial para estos dashboards).

Si decides usar **Streamlit Cloud**, el proceso es:
1. Subir esta carpeta a un repositorio de GitHub.
2. Ir a [share.streamlit.io](https://share.streamlit.io) y conectar el repositorio.

