import { NextResponse } from 'next/server'
import { kv } from '@vercel/kv'

export async function POST(request: Request) {
  try {
    const { messages } = await request.json()

    // Generar ID único para la conversación
    const conversationId = `conv_${Date.now()}`
    const timestamp = new Date().toISOString()

    // Guardar en Vercel KV
    await kv.set(conversationId, {
      messages,
      timestamp,
      userId: 'carrillo_bardo', // En producción, vendría del auth
    })

    // También guardar en la lista de conversaciones del usuario
    const userConversations = await kv.get<string[]>('conversations:carrillo_bardo') || []
    userConversations.push(conversationId)
    await kv.set('conversations:carrillo_bardo', userConversations)

    // Generar markdown para guardar localmente si se desea
    const markdown = generateMarkdown(messages, timestamp)

    return NextResponse.json({
      success: true,
      conversationId,
      markdown
    })

  } catch (error: any) {
    console.error('Error saving conversation:', error)
    return NextResponse.json(
      { error: 'Error guardando conversación', details: error.message },
      { status: 500 }
    )
  }
}

function generateMarkdown(messages: any[], timestamp: string) {
  let md = `# Conversación FinRobot\n\n`
  md += `**Fecha**: ${new Date(timestamp).toLocaleString('es-ES')}\n`
  md += `**Cliente**: Carrillo Bardo\n\n`
  md += `---\n\n`

  messages.forEach((msg) => {
    if (msg.role === 'user') {
      md += `## 👤 Usuario\n\n${msg.content}\n\n`
    } else if (msg.role === 'assistant') {
      md += `## 🤖 FinRobot\n\n${msg.content}\n\n`
    }
    md += `---\n\n`
  })

  return md
}

// Endpoint para recuperar conversaciones
export async function GET() {
  try {
    const conversationIds = await kv.get<string[]>('conversations:carrillo_bardo') || []

    const conversations = await Promise.all(
      conversationIds.map(async (id) => {
        const data = await kv.get(id) as Record<string, any> | null
        return { id, ...(data || {}) }
      })
    )

    return NextResponse.json({ conversations })

  } catch (error: any) {
    return NextResponse.json(
      { error: 'Error recuperando conversaciones', details: error.message },
      { status: 500 }
    )
  }
}
