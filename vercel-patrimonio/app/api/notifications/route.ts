import { NextResponse } from 'next/server'
import { kv } from '@vercel/kv'

// GET - Obtener notificaciones
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const unreadOnly = searchParams.get('unread') === 'true'
    const days = parseInt(searchParams.get('days') || '7')

    // Obtener fechas recientes
    const snapshotDates = await kv.get<string[]>('snapshots:dates') || []
    const recentDates = snapshotDates.slice(-days)

    // Obtener notificaciones
    const notifications = await Promise.all(
      recentDates.map(async (date) => {
        const notification = await kv.get<any>(`notification:${date}`)
        return notification ? { ...notification, date } : null
      })
    )

    // Filtrar nulls y por unread si corresponde
    let validNotifications = notifications.filter(n => n !== null)

    if (unreadOnly) {
      validNotifications = validNotifications.filter(n => !n.read)
    }

    return NextResponse.json({
      notifications: validNotifications,
      unreadCount: validNotifications.filter(n => !n.read).length,
      count: validNotifications.length
    })

  } catch (error: any) {
    console.error('Error fetching notifications:', error)
    return NextResponse.json(
      { error: 'Error recuperando notificaciones', details: error.message },
      { status: 500 }
    )
  }
}

// PATCH - Marcar notificación como leída
export async function PATCH(request: Request) {
  try {
    const { date } = await request.json()

    if (!date) {
      return NextResponse.json(
        { error: 'Fecha requerida' },
        { status: 400 }
      )
    }

    const notificationKey = `notification:${date}`
    const notification = await kv.get<any>(notificationKey)

    if (!notification) {
      return NextResponse.json(
        { error: 'Notificación no encontrada' },
        { status: 404 }
      )
    }

    // Marcar como leída
    notification.read = true
    await kv.set(notificationKey, notification)

    return NextResponse.json({
      success: true,
      notification
    })

  } catch (error: any) {
    console.error('Error updating notification:', error)
    return NextResponse.json(
      { error: 'Error actualizando notificación', details: error.message },
      { status: 500 }
    )
  }
}

// DELETE - Eliminar notificación
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date')

    if (!date) {
      return NextResponse.json(
        { error: 'Fecha requerida' },
        { status: 400 }
      )
    }

    const notificationKey = `notification:${date}`
    await kv.del(notificationKey)

    return NextResponse.json({
      success: true,
      message: `Notificación eliminada para ${date}`
    })

  } catch (error: any) {
    console.error('Error deleting notification:', error)
    return NextResponse.json(
      { error: 'Error eliminando notificación', details: error.message },
      { status: 500 }
    )
  }
}
