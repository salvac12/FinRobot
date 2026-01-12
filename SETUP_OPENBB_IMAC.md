# Guía de Implementación: OpenBB en iMac + Cloudflare Tunnel

**Objetivo:** Configurar tu iMac como servidor de precios OpenBB, accesible desde Vercel 24/7.

**Tiempo estimado:** 30-45 minutos

---

## Arquitectura Final

```
┌─────────────────────────────────────────────────────────────────┐
│                        INTERNET                                 │
│                                                                 │
│   Usuario ──► vercel-patrimonio.vercel.app                     │
│                         │                                       │
│                         ▼                                       │
│              openbb.tudominio.com (Cloudflare)                 │
│                         │                                       │
│                    ┌────┴────┐                                 │
│                    │ Túnel   │                                 │
│                    │Cloudflare│                                 │
│                    └────┬────┘                                 │
└─────────────────────────┼───────────────────────────────────────┘
                          │
┌─────────────────────────┼───────────────────────────────────────┐
│                    TU CASA                                      │
│                         │                                       │
│                         ▼                                       │
│   ┌─────────────────────────────────────────────────────────┐  │
│   │                    iMAC                                  │  │
│   │                                                          │  │
│   │   price_server.py (puerto 8000)                         │  │
│   │   ├── OpenBB Platform                                   │  │
│   │   ├── Precios en vivo                                   │  │
│   │   ├── Datos fundamentales                               │  │
│   │   ├── Holdings ETFs                                     │  │
│   │   └── Datos macroeconómicos                            │  │
│   │                                                          │  │
│   │   cloudflared (daemon)                                  │  │
│   │   └── Túnel seguro a Cloudflare                        │  │
│   └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Requisitos Previos

- [x] iMac siempre encendido
- [x] Dominio en Cloudflare
- [ ] Python 3.10+ instalado en iMac
- [ ] Homebrew instalado en iMac

---

## PARTE 1: Preparar el iMac

### 1.1 Verificar Python

```bash
# Verificar versión de Python
python3 --version

# Debe ser 3.10 o superior
# Si no lo tienes, instálalo con Homebrew:
brew install python@3.11
```

### 1.2 Clonar/Sincronizar el Proyecto

**Opción A: Si usas Git**
```bash
# Clonar el repositorio en el iMac
cd ~/Desktop
git clone <tu-repositorio> FinRobot

# O si ya lo tienes, actualizar
cd ~/Desktop/FinRobot
git pull
```

**Opción B: Si no usas Git**
```bash
# Copiar la carpeta desde tu portátil al iMac
# Puedes usar AirDrop, iCloud Drive, o USB
# Destino: ~/Desktop/FinRobot
```

### 1.3 Instalar Dependencias Python

```bash
cd ~/Desktop/FinRobot/mi_patrimonio

# Crear entorno virtual (recomendado)
python3 -m venv venv
source venv/bin/activate

# Instalar dependencias
pip install --upgrade pip
pip install -r requirements.txt

# Esto instalará:
# - openbb>=4.0.0
# - fastapi>=0.109.0
# - uvicorn>=0.27.0
# - yfinance>=0.2.36
# - pandas, numpy, etc.
```

### 1.4 Verificar que OpenBB Funciona

```bash
# Activar entorno virtual si no está activo
source ~/Desktop/FinRobot/mi_patrimonio/venv/bin/activate

# Probar OpenBB
python3 -c "from openbb import obb; print('OpenBB OK'); print(obb.equity.price.quote('AAPL', provider='yfinance'))"
```

Si ves datos de Apple, OpenBB está funcionando.

### 1.5 Probar el Servidor de Precios

```bash
cd ~/Desktop/FinRobot/mi_patrimonio
source venv/bin/activate

# Iniciar servidor
python price_server.py
```

Deberías ver:
```
╔═══════════════════════════════════════════════════════════════╗
║           FINROBOT PRICE SERVER - OpenBB                      ║
╚═══════════════════════════════════════════════════════════════╝

INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Probar en el navegador del iMac:**
- http://localhost:8000 → Debería mostrar `{"status": "ok", ...}`
- http://localhost:8000/docs → Documentación interactiva
- http://localhost:8000/api/prices?tickers=AAPL,MSFT → Precios en vivo

**Detén el servidor con Ctrl+C** (lo configuraremos como servicio después).

---

## PARTE 2: Configurar Cloudflare Tunnel

### 2.1 Instalar cloudflared en el iMac

```bash
# Instalar con Homebrew
brew install cloudflared

# Verificar instalación
cloudflared --version
```

### 2.2 Autenticarse en Cloudflare

```bash
cloudflared tunnel login
```

Esto abrirá el navegador. Selecciona el dominio que quieras usar (ej: `tudominio.com`).

### 2.3 Crear el Túnel

```bash
# Crear túnel llamado "finrobot-openbb"
cloudflared tunnel create finrobot-openbb

# Esto creará un archivo de credenciales en:
# ~/.cloudflared/<TUNNEL_ID>.json
# Guarda el TUNNEL_ID que te muestra
```

Anota el **TUNNEL_ID** (algo como `a1b2c3d4-e5f6-7890-abcd-ef1234567890`).

### 2.4 Configurar el Túnel

```bash
# Crear archivo de configuración
mkdir -p ~/.cloudflared
nano ~/.cloudflared/config.yml
```

Pega este contenido (reemplaza los valores):

```yaml
# ~/.cloudflared/config.yml

tunnel: <TU_TUNNEL_ID>
credentials-file: /Users/<TU_USUARIO>/.cloudflared/<TU_TUNNEL_ID>.json

ingress:
  # Servidor de precios OpenBB
  - hostname: openbb.tudominio.com
    service: http://localhost:8000

  # Regla catch-all (obligatoria)
  - service: http_status:404
```

**Reemplaza:**
- `<TU_TUNNEL_ID>` → El ID del túnel creado
- `<TU_USUARIO>` → Tu nombre de usuario en macOS
- `openbb.tudominio.com` → El subdominio que quieras usar

### 2.5 Crear el Registro DNS

```bash
# Crear registro DNS en Cloudflare
cloudflared tunnel route dns finrobot-openbb openbb.tudominio.com
```

Esto crea automáticamente el registro CNAME en tu dominio.

### 2.6 Probar el Túnel Manualmente

```bash
# En una terminal, inicia el servidor de precios
cd ~/Desktop/FinRobot/mi_patrimonio
source venv/bin/activate
python price_server.py

# En otra terminal, inicia el túnel
cloudflared tunnel run finrobot-openbb
```

**Probar desde cualquier dispositivo:**
- https://openbb.tudominio.com → `{"status": "ok", ...}`
- https://openbb.tudominio.com/api/prices?tickers=AAPL → Precios

---

## PARTE 3: Configurar como Servicios (Arranque Automático)

### 3.1 Crear Script de Inicio del Servidor OpenBB

```bash
nano ~/Desktop/FinRobot/mi_patrimonio/start_openbb_server.sh
```

Contenido:
```bash
#!/bin/bash

# start_openbb_server.sh
# Inicia el servidor de precios OpenBB

cd ~/Desktop/FinRobot/mi_patrimonio
source venv/bin/activate

# Log file
LOG_FILE=~/Desktop/FinRobot/mi_patrimonio/logs/server.log
mkdir -p ~/Desktop/FinRobot/mi_patrimonio/logs

echo "$(date): Iniciando servidor OpenBB..." >> $LOG_FILE

# Iniciar servidor
exec python price_server.py >> $LOG_FILE 2>&1
```

```bash
chmod +x ~/Desktop/FinRobot/mi_patrimonio/start_openbb_server.sh
```

### 3.2 Crear LaunchAgent para el Servidor OpenBB

```bash
nano ~/Library/LaunchAgents/com.finrobot.openbb-server.plist
```

Contenido (reemplaza `<TU_USUARIO>`):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.finrobot.openbb-server</string>

    <key>ProgramArguments</key>
    <array>
        <string>/bin/bash</string>
        <string>/Users/<TU_USUARIO>/Desktop/FinRobot/mi_patrimonio/start_openbb_server.sh</string>
    </array>

    <key>RunAtLoad</key>
    <true/>

    <key>KeepAlive</key>
    <true/>

    <key>StandardOutPath</key>
    <string>/Users/<TU_USUARIO>/Desktop/FinRobot/mi_patrimonio/logs/stdout.log</string>

    <key>StandardErrorPath</key>
    <string>/Users/<TU_USUARIO>/Desktop/FinRobot/mi_patrimonio/logs/stderr.log</string>

    <key>WorkingDirectory</key>
    <string>/Users/<TU_USUARIO>/Desktop/FinRobot/mi_patrimonio</string>
</dict>
</plist>
```

### 3.3 Crear LaunchAgent para Cloudflare Tunnel

```bash
nano ~/Library/LaunchAgents/com.finrobot.cloudflared.plist
```

Contenido (reemplaza `<TU_USUARIO>`):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.finrobot.cloudflared</string>

    <key>ProgramArguments</key>
    <array>
        <string>/opt/homebrew/bin/cloudflared</string>
        <string>tunnel</string>
        <string>run</string>
        <string>finrobot-openbb</string>
    </array>

    <key>RunAtLoad</key>
    <true/>

    <key>KeepAlive</key>
    <true/>

    <key>StandardOutPath</key>
    <string>/Users/<TU_USUARIO>/Desktop/FinRobot/mi_patrimonio/logs/cloudflared.log</string>

    <key>StandardErrorPath</key>
    <string>/Users/<TU_USUARIO>/Desktop/FinRobot/mi_patrimonio/logs/cloudflared-error.log</string>
</dict>
</plist>
```

**Nota:** Si tu Mac es Intel (no Apple Silicon), cambia `/opt/homebrew/bin/cloudflared` por `/usr/local/bin/cloudflared`.

### 3.4 Activar los Servicios

```bash
# Cargar los servicios
launchctl load ~/Library/LaunchAgents/com.finrobot.openbb-server.plist
launchctl load ~/Library/LaunchAgents/com.finrobot.cloudflared.plist

# Verificar que están corriendo
launchctl list | grep finrobot
```

Deberías ver ambos servicios listados.

### 3.5 Comandos Útiles para Gestionar los Servicios

```bash
# Ver estado
launchctl list | grep finrobot

# Detener servidor OpenBB
launchctl unload ~/Library/LaunchAgents/com.finrobot.openbb-server.plist

# Iniciar servidor OpenBB
launchctl load ~/Library/LaunchAgents/com.finrobot.openbb-server.plist

# Detener túnel Cloudflare
launchctl unload ~/Library/LaunchAgents/com.finrobot.cloudflared.plist

# Iniciar túnel Cloudflare
launchctl load ~/Library/LaunchAgents/com.finrobot.cloudflared.plist

# Ver logs en tiempo real
tail -f ~/Desktop/FinRobot/mi_patrimonio/logs/server.log
tail -f ~/Desktop/FinRobot/mi_patrimonio/logs/cloudflared.log
```

---

## PARTE 4: Configurar Vercel para Usar tu iMac

### 4.1 Añadir Variable de Entorno en Vercel

1. Ve a https://vercel.com/dashboard
2. Selecciona el proyecto `vercel-patrimonio`
3. Ve a **Settings** → **Environment Variables**
4. Añade:

| Nombre | Valor |
|--------|-------|
| `NEXT_PUBLIC_PRICE_SERVER_URL` | `https://openbb.tudominio.com` |

5. **Redeploy** el proyecto para que tome la nueva variable.

### 4.2 Verificar la Conexión

Después del redeploy:

1. Abre https://vercel-patrimonio.vercel.app
2. Ve a la pestaña **P&L Tracking**
3. Deberías ver:
   - "OpenBB Conectado" con icono verde
   - Precios actualizándose en vivo
   - "X/Y en vivo" mostrando cuántos precios se obtuvieron

---

## PARTE 5: Verificación Final

### Checklist

- [ ] El servidor OpenBB responde en http://localhost:8000 (desde el iMac)
- [ ] El túnel está activo: https://openbb.tudominio.com responde
- [ ] Los servicios arrancan automáticamente al reiniciar el iMac
- [ ] Vercel puede conectar al servidor (ver estado en dashboard)
- [ ] Los precios se actualizan en vivo en el panel

### Probar Todo el Flujo

```bash
# Desde cualquier terminal (tu portátil, móvil, etc.)
curl https://openbb.tudominio.com/api/prices?tickers=VUSA,VUAA,BTC,ETH
```

Deberías recibir JSON con los precios en vivo.

---

## Troubleshooting

### El servidor no arranca

```bash
# Ver logs
cat ~/Desktop/FinRobot/mi_patrimonio/logs/stderr.log

# Verificar que el entorno virtual tiene las dependencias
source ~/Desktop/FinRobot/mi_patrimonio/venv/bin/activate
pip list | grep openbb
```

### El túnel no conecta

```bash
# Ver logs de cloudflared
cat ~/Desktop/FinRobot/mi_patrimonio/logs/cloudflared-error.log

# Verificar configuración
cloudflared tunnel list
cat ~/.cloudflared/config.yml
```

### Vercel no conecta al servidor

1. Verificar que la URL es correcta en las variables de entorno
2. Verificar que el túnel está activo: https://openbb.tudominio.com
3. Ver logs en la consola del navegador (F12)

### El iMac se duerme

Configurar para que no duerma:
1. **Preferencias del Sistema** → **Batería** (o **Ahorro de Energía**)
2. Desactivar "Poner en reposo los discos duros cuando sea posible"
3. Activar "Impedir que el ordenador entre en reposo automáticamente"

---

## Mantenimiento

### Actualizar OpenBB

```bash
cd ~/Desktop/FinRobot/mi_patrimonio
source venv/bin/activate
pip install --upgrade openbb

# Reiniciar servidor
launchctl unload ~/Library/LaunchAgents/com.finrobot.openbb-server.plist
launchctl load ~/Library/LaunchAgents/com.finrobot.openbb-server.plist
```

### Actualizar el Código

```bash
cd ~/Desktop/FinRobot
git pull

# Reiniciar servidor
launchctl unload ~/Library/LaunchAgents/com.finrobot.openbb-server.plist
launchctl load ~/Library/LaunchAgents/com.finrobot.openbb-server.plist
```

### Ver Estadísticas del Túnel

```bash
# En el dashboard de Cloudflare
# Zero Trust → Access → Tunnels → finrobot-openbb
```

---

## Resumen de URLs

| Servicio | URL |
|----------|-----|
| Panel Principal | https://vercel-patrimonio.vercel.app |
| API OpenBB (pública) | https://openbb.tudominio.com |
| API OpenBB (local) | http://localhost:8000 |
| Documentación API | https://openbb.tudominio.com/docs |
| Cloudflare Dashboard | https://dash.cloudflare.com |
| Vercel Dashboard | https://vercel.com/dashboard |

---

## Seguridad (Opcional pero Recomendado)

### Añadir Autenticación Básica

Si quieres proteger la API con contraseña, edita `price_server.py` y añade autenticación.

### Usar Cloudflare Access

1. Ve a Cloudflare Dashboard → Zero Trust → Access → Applications
2. Crea una aplicación para `openbb.tudominio.com`
3. Configura políticas (email, one-time PIN, etc.)

Esto añade una capa de autenticación antes de acceder a tu API.

---

**Documento creado:** 11 Enero 2026
**Última actualización:** 11 Enero 2026
**Versión:** 1.0
