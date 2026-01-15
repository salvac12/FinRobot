import { NextResponse } from 'next/server'
import { kv } from '@vercel/kv'
import { ALL_TRACKED_POSITIONS } from '@/lib/portfolioTracking'
import { getSnapshotKey, getSnapshotListKey, formatDateForSnapshot, formatTimestampForSnapshot } from '@/lib/portfolioSnapshot'

// Endpoint ejecutado por Vercel Cron cada día a las 22:00 UTC
export async function GET(request: Request) {
  try {
    // Verificar que la request viene del cron de Vercel
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env['CRON_SECRET']}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('🚀 Starting daily portfolio update...')

    // 1. Actualizar precios de todas las posiciones
    const updatedPrices = await updateAllPrices()
    console.log('✅ Prices updated:', Object.keys(updatedPrices).length, 'tickers')

    // 2. Calcular estadísticas actuales
    const stats = calculateCurrentStats(updatedPrices)
    console.log('📊 Stats calculated:', stats)

    // 3. Guardar snapshot diario
    const snapshot = {
      timestamp: formatTimestampForSnapshot(),
      date: formatDateForSnapshot(),
      ...stats
    }

    const snapshotKey = getSnapshotKey(snapshot.date)
    await kv.set(snapshotKey, snapshot)

    // Actualizar lista de fechas
    const snapshotDates = await kv.get<string[]>(getSnapshotListKey()) || []
    if (!snapshotDates.includes(snapshot.date)) {
      snapshotDates.push(snapshot.date)
      snapshotDates.sort()
      await kv.set(getSnapshotListKey(), snapshotDates)
    }

    console.log('💾 Snapshot saved:', snapshot.date)

    // 4. Detectar cambios significativos
    const alerts = await detectSignificantChanges(snapshot, snapshotDates)
    console.log('🔔 Alerts detected:', alerts.length)

    // 5. Enviar notificaciones si hay cambios importantes
    if (alerts.length > 0) {
      await sendNotifications(alerts, snapshot)
      console.log('📧 Notifications sent')
    }

    return NextResponse.json({
      success: true,
      date: snapshot.date,
      stats: {
        totalValue: snapshot.totalValue,
        totalPnL: snapshot.totalPnL,
        totalPnLPct: snapshot.totalPnLPct
      },
      pricesUpdated: Object.keys(updatedPrices).length,
      alerts: alerts.length,
      message: 'Daily update completed successfully'
    })

  } catch (error: any) {
    console.error('❌ Error in daily update:', error)
    return NextResponse.json(
      { error: 'Daily update failed', details: error.message },
      { status: 500 }
    )
  }
}

// Actualizar precios de todos los tickers
async function updateAllPrices() {
  const tickers = ALL_TRACKED_POSITIONS.map(p => p.ticker)
  const uniqueTickers = Array.from(new Set(tickers))

  console.log('🔄 Fetching prices for:', uniqueTickers.join(', '))

  // Llamar a la API de precios
  const tickersParam = uniqueTickers.join(',')
  const vercelUrl = process.env['VERCEL_URL']
  const baseUrl = vercelUrl
    ? `https://${vercelUrl}`
    : 'http://localhost:3000'

  const response = await fetch(`${baseUrl}/api/prices?tickers=${tickersParam}`)

  if (!response.ok) {
    throw new Error('Failed to fetch prices')
  }

  const data = await response.json()
  return data.prices || {}
}

// Calcular estadísticas actuales con precios actualizados
function calculateCurrentStats(updatedPrices: Record<string, any>) {
  let totalCost = 0
  let totalValue = 0
  let rvValue = 0
  let rvCost = 0
  let rfValue = 0
  let rfCost = 0
  let indexaValue = 0
  let indexaPnL = 0
  let bankinterValue = 0
  let bankinterPnL = 0

  const positions = ALL_TRACKED_POSITIONS.map(p => {
    // Usar precio actualizado si está disponible, sino usar el actual
    const priceData = updatedPrices[p.ticker]
    const currentPrice = priceData?.price || p.currentPrice
    const currentValue = p.shares * currentPrice
    const pnl = currentValue - p.totalCost

    // Acumular totales
    totalCost += p.totalCost
    totalValue += currentValue

    if (p.categoria === 'RV') {
      rvValue += currentValue
      rvCost += p.totalCost
    } else if (p.categoria === 'RF') {
      rfValue += currentValue
      rfCost += p.totalCost
    }

    if (p.broker === 'Indexa') {
      indexaValue += currentValue
      indexaPnL += pnl
    } else if (p.broker === 'Bankinter') {
      bankinterValue += currentValue
      bankinterPnL += pnl
    }

    return {
      id: p.id,
      ticker: p.ticker,
      currentPrice,
      currentValue,
      shares: p.shares
    }
  })

  const totalPnL = totalValue - totalCost
  const totalPnLPct = (totalPnL / totalCost) * 100

  return {
    totalValue,
    totalCost,
    totalPnL,
    totalPnLPct,
    rvValue,
    rvCost,
    rvPnL: rvValue - rvCost,
    rvPnLPct: rvCost > 0 ? ((rvValue - rvCost) / rvCost) * 100 : 0,
    rfValue,
    rfCost,
    rfPnL: rfValue - rfCost,
    rfPnLPct: rfCost > 0 ? ((rfValue - rfCost) / rfCost) * 100 : 0,
    indexaValue,
    indexaPnL,
    bankinterValue,
    bankinterPnL,
    andbankValue: 0,
    andbankPnL: 0,
    oroValue: 0,
    oroPnL: 0,
    criptoValue: 0,
    criptoPnL: 0,
    liquidezValue: 0,
    positions
  }
}

// Detectar cambios significativos
async function detectSignificantChanges(currentSnapshot: any, dates: string[]) {
  const alerts: Array<{
    type: string
    severity: 'info' | 'warning' | 'critical'
    message: string
    value: number
  }> = []

  if (dates.length === 0) {
    return alerts // Primer snapshot, no hay con qué comparar
  }

  // Obtener snapshot de ayer
  const yesterdayDate = dates[dates.length - 1]
  if (!yesterdayDate) {
    return alerts // No date available
  }
  const yesterdaySnapshot = await kv.get<any>(getSnapshotKey(yesterdayDate))

  if (!yesterdaySnapshot) {
    return alerts
  }

  // Calcular cambio diario
  const dailyChange = currentSnapshot.totalValue - yesterdaySnapshot.totalValue
  const dailyChangePct = (dailyChange / yesterdaySnapshot.totalValue) * 100

  // Alertas por cambio diario
  if (Math.abs(dailyChangePct) >= 5) {
    alerts.push({
      type: 'DAILY_CHANGE_LARGE',
      severity: 'warning',
      message: `Cambio diario significativo: ${dailyChangePct >= 0 ? '+' : ''}${dailyChangePct.toFixed(2)}%`,
      value: dailyChangePct
    })
  }

  if (Math.abs(dailyChangePct) >= 10) {
    alerts.push({
      type: 'DAILY_CHANGE_CRITICAL',
      severity: 'critical',
      message: `¡ALERTA! Cambio diario extremo: ${dailyChangePct >= 0 ? '+' : ''}${dailyChangePct.toFixed(2)}%`,
      value: dailyChangePct
    })
  }

  // Alertas por rendimiento total
  if (currentSnapshot.totalPnLPct < -10) {
    alerts.push({
      type: 'TOTAL_LOSS',
      severity: 'warning',
      message: `Portfolio en pérdidas: ${currentSnapshot.totalPnLPct.toFixed(2)}%`,
      value: currentSnapshot.totalPnLPct
    })
  }

  if (currentSnapshot.totalPnLPct >= 20) {
    alerts.push({
      type: 'TOTAL_GAIN',
      severity: 'info',
      message: `¡Gran rendimiento! Portfolio +${currentSnapshot.totalPnLPct.toFixed(2)}%`,
      value: currentSnapshot.totalPnLPct
    })
  }

  // Alertas por mejor/peor día histórico
  const allSnapshots = await Promise.all(
    dates.map(date => kv.get<any>(getSnapshotKey(date)))
  )

  const validSnapshots = allSnapshots.filter(s => s !== null)
  let bestDailyChange = -Infinity
  let worstDailyChange = Infinity

  for (let i = 1; i < validSnapshots.length; i++) {
    const prev = validSnapshots[i - 1]
    const curr = validSnapshots[i]
    const change = ((curr.totalValue - prev.totalValue) / prev.totalValue) * 100

    if (change > bestDailyChange) bestDailyChange = change
    if (change < worstDailyChange) worstDailyChange = change
  }

  if (dailyChangePct >= bestDailyChange && dailyChangePct > 0) {
    alerts.push({
      type: 'BEST_DAY',
      severity: 'info',
      message: `🏆 ¡Nuevo mejor día! +${dailyChangePct.toFixed(2)}%`,
      value: dailyChangePct
    })
  }

  if (dailyChangePct <= worstDailyChange && dailyChangePct < 0) {
    alerts.push({
      type: 'WORST_DAY',
      severity: 'warning',
      message: `📉 Peor día registrado: ${dailyChangePct.toFixed(2)}%`,
      value: dailyChangePct
    })
  }

  return alerts
}

// Enviar notificaciones
async function sendNotifications(alerts: any[], snapshot: any) {
  // Preparar mensaje
  const criticalAlerts = alerts.filter(a => a.severity === 'critical')
  const warningAlerts = alerts.filter(a => a.severity === 'warning')
  const infoAlerts = alerts.filter(a => a.severity === 'info')

  const message = `
📊 Portfolio Update - ${snapshot.date}

💰 Valor Total: €${snapshot.totalValue.toFixed(2)}
📈 P&L Total: ${snapshot.totalPnLPct >= 0 ? '+' : ''}${snapshot.totalPnLPct.toFixed(2)}% (€${snapshot.totalPnL.toFixed(2)})

${criticalAlerts.length > 0 ? `
🚨 CRÍTICO:
${criticalAlerts.map(a => `- ${a.message}`).join('\n')}
` : ''}

${warningAlerts.length > 0 ? `
⚠️ Advertencias:
${warningAlerts.map(a => `- ${a.message}`).join('\n')}
` : ''}

${infoAlerts.length > 0 ? `
ℹ️ Info:
${infoAlerts.map(a => `- ${a.message}`).join('\n')}
` : ''}
  `.trim()

  console.log('📧 Notification message:', message)

  // Aquí puedes integrar con:
  // 1. Email (Resend, SendGrid, etc.)
  // 2. Telegram Bot
  // 3. Slack Webhook
  // 4. Discord Webhook
  // 5. SMS (Twilio)

  // Ejemplo: Guardar notificación en KV para mostrar en la app
  const notificationKey = `notification:${snapshot.date}`
  await kv.set(notificationKey, {
    date: snapshot.date,
    alerts,
    message,
    read: false
  })

  // TODO: Implementar envío real de notificaciones aquí
  // Por ahora, solo guardamos en KV para consultar después

  return true
}
