import { NextResponse } from 'next/server'
import { kv } from '@vercel/kv'
import {
  PortfolioSnapshot,
  getSnapshotKey,
  getSnapshotListKey,
  formatDateForSnapshot,
  formatTimestampForSnapshot
} from '@/lib/portfolioSnapshot'

// GET - Obtener snapshots históricos
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get('days') || '30')
    const startDate = searchParams.get('startDate') // YYYY-MM-DD
    const endDate = searchParams.get('endDate') // YYYY-MM-DD

    // Obtener lista de fechas con snapshots
    const snapshotDates = await kv.get<string[]>(getSnapshotListKey()) || []

    let filteredDates = snapshotDates

    // Filtrar por rango de fechas si se especifica
    if (startDate && endDate) {
      filteredDates = snapshotDates.filter(date =>
        date >= startDate && date <= endDate
      )
    } else if (days > 0) {
      // Últimos N días
      filteredDates = snapshotDates.slice(-days)
    }

    // Obtener snapshots
    const snapshots = await Promise.all(
      filteredDates.map(async (date) => {
        const snapshot = await kv.get<PortfolioSnapshot>(getSnapshotKey(date))
        return snapshot
      })
    )

    // Filtrar nulls
    const validSnapshots = snapshots.filter(s => s !== null) as PortfolioSnapshot[]

    return NextResponse.json({
      snapshots: validSnapshots,
      count: validSnapshots.length
    })

  } catch (error: any) {
    console.error('Error fetching snapshots:', error)
    return NextResponse.json(
      { error: 'Error recuperando snapshots', details: error.message },
      { status: 500 }
    )
  }
}

// POST - Guardar nuevo snapshot
export async function POST(request: Request) {
  try {
    const snapshot: PortfolioSnapshot = await request.json()

    // Validar datos mínimos
    if (!snapshot.totalValue || !snapshot.totalCost) {
      return NextResponse.json(
        { error: 'Datos de snapshot inválidos' },
        { status: 400 }
      )
    }

    // Generar fecha si no está presente
    if (!snapshot.date) {
      snapshot.date = formatDateForSnapshot()
    }
    if (!snapshot.timestamp) {
      snapshot.timestamp = formatTimestampForSnapshot()
    }

    const snapshotKey = getSnapshotKey(snapshot.date)

    // Guardar snapshot
    await kv.set(snapshotKey, snapshot)

    // Actualizar lista de fechas
    const snapshotDates = await kv.get<string[]>(getSnapshotListKey()) || []
    if (!snapshotDates.includes(snapshot.date)) {
      snapshotDates.push(snapshot.date)
      snapshotDates.sort()
      await kv.set(getSnapshotListKey(), snapshotDates)
    }

    return NextResponse.json({
      success: true,
      snapshot,
      message: `Snapshot guardado para ${snapshot.date}`
    })

  } catch (error: any) {
    console.error('Error saving snapshot:', error)
    return NextResponse.json(
      { error: 'Error guardando snapshot', details: error.message },
      { status: 500 }
    )
  }
}

// DELETE - Eliminar snapshot (para correcciones)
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

    const snapshotKey = getSnapshotKey(date)

    // Eliminar snapshot
    await kv.del(snapshotKey)

    // Actualizar lista de fechas
    const snapshotDates = await kv.get<string[]>(getSnapshotListKey()) || []
    const updatedDates = snapshotDates.filter(d => d !== date)
    await kv.set(getSnapshotListKey(), updatedDates)

    return NextResponse.json({
      success: true,
      message: `Snapshot eliminado para ${date}`
    })

  } catch (error: any) {
    console.error('Error deleting snapshot:', error)
    return NextResponse.json(
      { error: 'Error eliminando snapshot', details: error.message },
      { status: 500 }
    )
  }
}
