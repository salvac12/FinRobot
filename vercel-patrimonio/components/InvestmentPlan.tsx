'use client'

import { Calendar, TrendingUp, TrendingDown, Building2, CheckCircle2, Clock } from 'lucide-react'
import { Operation, getOperationsByFase, getTotalInversion } from '@/lib/portfolioPlans'

type Props = {
  ventas: Operation[]
  compras: Operation[]
  portfolioName: string
}

export default function InvestmentPlan({ ventas, compras, portfolioName }: Props) {
  const comprasPorFase = getOperationsByFase(compras)
  const totalVentas = getTotalInversion(ventas)
  const totalCompras = getTotalInversion(compras)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          📋 Plan de Inversión Detallado
        </h2>
        <p className="text-slate-600">
          Patrimonio: <strong>{portfolioName}</strong>
        </p>
      </div>

      {/* Resumen Financiero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Ventas Ejecutadas</span>
            <TrendingDown className="w-5 h-5 text-red-500" />
          </div>
          <div className="text-2xl font-bold text-red-600">
            €{Math.abs(totalVentas).toLocaleString()}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {ventas.length} operaciones
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Compras Planificadas</span>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-green-600">
            €{totalCompras.toLocaleString()}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {compras.length} operaciones
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Balance Neto</span>
            <Building2 className="w-5 h-5 text-blue-500" />
          </div>
          <div className={`text-2xl font-bold ${
            (totalCompras + totalVentas) >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {(totalCompras + totalVentas) >= 0 ? '+' : ''}€{(totalCompras + totalVentas).toLocaleString()}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Capital neto invertido
          </div>
        </div>
      </div>

      {/* Ventas (si existen) */}
      {ventas.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <TrendingDown className="w-5 h-5 text-red-500" />
              <span>Fase 0: Ventas Ejecutadas (Diciembre 2025)</span>
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Fecha</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Ticker</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Activo</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-600 uppercase">Importe</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Vehículo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Motivo</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-600 uppercase">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ventas.map((op, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm text-slate-600">{formatDate(op.fecha)}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono font-semibold text-slate-900">{op.ticker}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-900">{op.nombre}</td>
                    <td className="px-4 py-3 text-right font-semibold text-red-600">
                      €{Math.abs(op.importe).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                        op.vehiculo === 'Sociedad'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {op.vehiculo} ({op.broker})
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{op.notas}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center space-x-1 text-green-600">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-xs font-medium">{op.estado}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Compras por Fase */}
      {Object.entries(comprasPorFase).map(([fase, operations]) => (
        <div key={fase} className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span>{fase}</span>
              <span className="text-sm font-normal text-slate-500">
                (€{getTotalInversion(operations).toLocaleString()})
              </span>
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Fecha</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Ticker</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Activo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">ISIN</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Tipo</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-600 uppercase">Importe</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Vehículo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-600 uppercase">Notas</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-600 uppercase">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {operations.map((op, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">
                      {formatDate(op.fecha)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono font-semibold text-slate-900">{op.ticker}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-900">{op.nombre}</td>
                    <td className="px-4 py-3">
                      {op.isin ? (
                        <span className="font-mono text-xs text-slate-600">{op.isin}</span>
                      ) : (
                        <span className="text-xs text-slate-400">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                        op.tipo === 'ETF' ? 'bg-green-100 text-green-800' :
                        op.tipo === 'Acción' ? 'bg-orange-100 text-orange-800' :
                        op.tipo === 'Fondo' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {op.tipo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-green-600">
                      €{op.importe.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                          op.vehiculo === 'Sociedad'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}>
                          {op.vehiculo}
                        </span>
                        <div className="text-xs text-slate-500 mt-1">{op.broker}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{op.notas}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center space-x-1 ${
                        op.estado === 'Ejecutado' ? 'text-green-600' :
                        op.estado === 'Planificado' ? 'text-blue-600' :
                        'text-slate-600'
                      }`}>
                        {op.estado === 'Ejecutado' ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Clock className="w-4 h-4" />
                        )}
                        <span className="text-xs font-medium">{op.estado}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Timeline Visual */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">📅 Timeline de Inversiones</h3>
        <div className="relative">
          {compras.map((op, idx) => (
            <div key={idx} className="flex items-start space-x-4 mb-6 last:mb-0">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${
                  op.estado === 'Ejecutado' ? 'bg-green-500' : 'bg-blue-500'
                }`} />
                {idx < compras.length - 1 && (
                  <div className="w-0.5 h-full bg-slate-200 my-1" style={{ minHeight: '40px' }} />
                )}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-900">{op.ticker} - {op.nombre}</div>
                    <div className="text-sm text-slate-600">{formatDate(op.fecha)} • {op.fase}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">€{op.importe.toLocaleString()}</div>
                    <div className="text-xs text-slate-500">{op.vehiculo}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}
