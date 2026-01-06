'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Save, Loader2 } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { PortfolioId, ALL_PORTFOLIOS } from '@/lib/portfolioData'

type Message = {
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
}

type Props = {
  selectedPortfolio: PortfolioId
}

export default function ChatPanel({ selectedPortfolio }: Props) {
  const portfolio = ALL_PORTFOLIOS[selectedPortfolio]

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'system',
      content: `Bienvenido al chat de FinRobot para el patrimonio de **${portfolio.nombre}** (${portfolio.titular}).

Valor total: €${portfolio.valor_total.toLocaleString()}

Soy tu asesor financiero personal especializado. Puedo ayudarte con:
• Análisis de mercado
• Recomendaciones de inversión
• Estrategias de rebalanceo
• Optimización fiscal

¿En qué puedo ayudarte hoy?`,
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Reset messages when portfolio changes
  useEffect(() => {
    setMessages([{
      role: 'system',
      content: `Bienvenido al chat de FinRobot para el patrimonio de **${portfolio.nombre}** (${portfolio.titular}).

Valor total: €${portfolio.valor_total.toLocaleString()}

Soy tu asesor financiero personal especializado. Puedo ayudarte con:
• Análisis de mercado
• Recomendaciones de inversión
• Estrategias de rebalanceo
• Optimización fiscal

¿En qué puedo ayudarte hoy?`,
      timestamp: new Date()
    }])
  }, [selectedPortfolio, portfolio.nombre, portfolio.titular, portfolio.valor_total])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          history: messages.slice(-5),
          portfolioId: selectedPortfolio
        })
      })

      const data = await response.json()

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Lo siento, hubo un error al procesar tu consulta. Por favor intenta de nuevo.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveConversation = async () => {
    try {
      await fetch('/api/save-conversation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages,
          portfolioId: selectedPortfolio,
          portfolioName: portfolio.nombre
        })
      })
      alert('Conversación guardada correctamente')
    } catch (error) {
      alert('Error al guardar la conversación')
    }
  }

  const getSuggestedQuestions = () => {
    if (selectedPortfolio === 'consolidado') {
      return [
        "¿Cómo puedo optimizar la distribución familiar?",
        "¿Debería consolidar más posiciones?",
        "Analiza la diversificación total",
        "¿Cómo balancear riesgos entre patrimonios?"
      ]
    } else if (selectedPortfolio === 'madre') {
      return [
        "¿Es apropiada la distribución para el perfil conservador?",
        "¿Debería aumentar la liquidez?",
        "¿Qué fondos de renta fija recomiendas?",
        "Analiza la estructura de renta fija"
      ]
    } else {
      return [
        "¿Cómo está el mercado de semiconductores?",
        "¿Debería comprar NVDA en este momento?",
        "Analiza mi plan de rebalanceo de enero",
        "¿Qué piensas de rotar de BOTZ a SEMI?"
      ]
    }
  }

  const suggestedQuestions = getSuggestedQuestions()

  return (
    <div className="flex flex-col h-[calc(100vh-250px)] bg-white rounded-lg shadow">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <div>
          <h2 className="text-lg font-semibold">Chat con FinRobot</h2>
          <p className="text-sm text-slate-500">
            Patrimonio: {portfolio.nombre} • €{portfolio.valor_total.toLocaleString()}
          </p>
        </div>
        <button
          onClick={handleSaveConversation}
          className="flex items-center space-x-2 px-3 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Guardar</span>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`chat-message ${message.role}`}
          >
            {message.role === 'user' ? (
              <div>{message.content}</div>
            ) : (
              <ReactMarkdown className="prose prose-sm max-w-none">
                {message.content}
              </ReactMarkdown>
            )}
            <div className="text-xs opacity-50 mt-1">
              {message.timestamp.toLocaleTimeString()}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="chat-message assistant">
            <div className="flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>FinRobot está pensando...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 1 && (
        <div className="p-4 border-t border-slate-200 bg-slate-50">
          <p className="text-sm font-medium text-slate-700 mb-2">Preguntas sugeridas:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => setInput(question)}
                className="text-left text-sm px-3 py-2 bg-white border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-slate-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Pregunta sobre ${portfolio.nombre}...`}
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Enviar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
