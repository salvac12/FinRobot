'use client'

import { Users, User, Building2 } from 'lucide-react'
import { PortfolioId } from '@/lib/portfolioData'

type Props = {
  selectedPortfolio: PortfolioId
  onSelect: (id: PortfolioId) => void
}

export default function PortfolioSelector({ selectedPortfolio, onSelect }: Props) {
  const portfolios = [
    {
      id: 'salva' as PortfolioId,
      name: 'Salva',
      fullName: 'Carrillo Sánchez',
      icon: User,
      color: 'blue'
    },
    {
      id: 'madre' as PortfolioId,
      name: 'Madre',
      fullName: 'Carrillo Madre',
      icon: User,
      color: 'purple'
    },
    {
      id: 'consolidado' as PortfolioId,
      name: 'Familia',
      fullName: 'Consolidado',
      icon: Users,
      color: 'green'
    }
  ]

  return (
    <div className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4 py-3">
          <Building2 className="w-5 h-5 text-slate-400" />
          <span className="text-sm font-medium text-slate-600">Patrimonio:</span>

          <div className="flex space-x-2">
            {portfolios.map((portfolio) => {
              const Icon = portfolio.icon
              const isSelected = selectedPortfolio === portfolio.id

              return (
                <button
                  key={portfolio.id}
                  onClick={() => onSelect(portfolio.id)}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all
                    ${isSelected
                      ? `bg-${portfolio.color}-500 text-white shadow-md`
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }
                  `}
                  style={isSelected ? {
                    backgroundColor: portfolio.color === 'blue' ? '#3b82f6' :
                                    portfolio.color === 'purple' ? '#9333ea' :
                                    '#10b981'
                  } : undefined}
                >
                  <Icon className="w-4 h-4" />
                  <div className="text-left">
                    <div className="font-semibold">{portfolio.name}</div>
                    {isSelected && (
                      <div className="text-xs opacity-90">{portfolio.fullName}</div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
