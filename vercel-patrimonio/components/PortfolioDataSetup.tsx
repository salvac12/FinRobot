'use client'

import { useState } from 'react'
import { Check, ChevronRight, Save } from 'lucide-react'

type SetupStep = 'indexa' | 'bankinter' | 'andbank' | 'oro' | 'cripto' | 'review'

interface PortfolioData {
  // Indexa - Ya tenemos los datos
  indexa: {
    complete: boolean
  }

  // Bankinter
  bankinter: {
    xrs2Shares: number
    xrs2AvgPrice: number
    xrs2PurchaseDate: string
    exxvShares: number
    exxvAvgPrice: number
    exxvPurchaseDate: string
    exxbShares: number
    exxbAvgPrice: number
    exxbPurchaseDate: string
    exxyShares: number
    exxyAvgPrice: number
    exxyPurchaseDate: string
  }

  // Andbank
  andbank: {
    wfCreditShares: number
    wfCreditAvgPrice: number
    wfCreditTotalCost: number
    wfCreditCurrentValue: number
    wfCreditPurchaseDate: string
    liquidez: number
  }

  // Oro
  oro: {
    gramos: number
    precioCompraPromedio: number
    totalInvertido: number
    valorActual: number
  }

  // Cripto
  cripto: {
    btcCantidad: number
    btcPrecioCompraPromedio: number
    btcTotalInvertido: number
    ethCantidad: number
    ethPrecioCompraPromedio: number
    ethTotalInvertido: number
    fuenteActualizacion: string
  }
}

export default function PortfolioDataSetup({ onComplete }: { onComplete?: (data: PortfolioData) => void }) {
  const [currentStep, setCurrentStep] = useState<SetupStep>('indexa')
  const [data, setData] = useState<PortfolioData>({
    indexa: { complete: true },
    bankinter: {
      xrs2Shares: 35,
      xrs2AvgPrice: 0,
      xrs2PurchaseDate: '',
      exxvShares: 120,
      exxvAvgPrice: 35.16,
      exxvPurchaseDate: '2026-01-05',
      exxbShares: 100,
      exxbAvgPrice: 79.90,
      exxbPurchaseDate: '2026-01-05',
      exxyShares: 120,
      exxyAvgPrice: 27.26,
      exxyPurchaseDate: '2026-01-05'
    },
    andbank: {
      wfCreditShares: 0,
      wfCreditAvgPrice: 0,
      wfCreditTotalCost: 0,
      wfCreditCurrentValue: 174000,
      wfCreditPurchaseDate: '',
      liquidez: 183188
    },
    oro: {
      gramos: 0,
      precioCompraPromedio: 0,
      totalInvertido: 0,
      valorActual: 36409
    },
    cripto: {
      btcCantidad: 0,
      btcPrecioCompraPromedio: 0,
      btcTotalInvertido: 0,
      ethCantidad: 0,
      ethPrecioCompraPromedio: 0,
      ethTotalInvertido: 0,
      fuenteActualizacion: ''
    }
  })

  const steps: { id: SetupStep; title: string; description: string }[] = [
    { id: 'indexa', title: 'Indexa Capital', description: 'Datos ya cargados desde CSV' },
    { id: 'bankinter', title: 'Bankinter', description: 'ETFs: XRS2, EXXV, EXXB, EXXY' },
    { id: 'andbank', title: 'Andbank', description: 'WF Euro Credit + Liquidez' },
    { id: 'oro', title: 'Oro Físico', description: 'Inversión en oro' },
    { id: 'cripto', title: 'Criptomonedas', description: 'BTC y ETH' },
    { id: 'review', title: 'Revisión', description: 'Confirmar todos los datos' }
  ]

  const currentStepIndex = steps.findIndex(s => s.id === currentStep)

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1
    const nextStep = steps[nextIndex]
    if (nextIndex < steps.length && nextStep) {
      setCurrentStep(nextStep.id)
    }
  }

  const handlePrevious = () => {
    const prevIndex = currentStepIndex - 1
    const prevStep = steps[prevIndex]
    if (prevIndex >= 0 && prevStep) {
      setCurrentStep(prevStep.id)
    }
  }

  const handleSave = () => {
    // Guardar en localStorage
    localStorage.setItem('portfolioData', JSON.stringify(data))
    if (onComplete) {
      onComplete(data)
    }
    alert('✅ Datos guardados correctamente')
  }

  const updateBankinter = (field: keyof PortfolioData['bankinter'], value: any) => {
    setData(prev => ({
      ...prev,
      bankinter: { ...prev.bankinter, [field]: value }
    }))
  }

  const updateAndbank = (field: keyof PortfolioData['andbank'], value: any) => {
    setData(prev => ({
      ...prev,
      andbank: { ...prev.andbank, [field]: value }
    }))
  }

  const updateOro = (field: keyof PortfolioData['oro'], value: any) => {
    setData(prev => ({
      ...prev,
      oro: { ...prev.oro, [field]: value }
    }))
  }

  const updateCripto = (field: keyof PortfolioData['cripto'], value: any) => {
    setData(prev => ({
      ...prev,
      cripto: { ...prev.cripto, [field]: value }
    }))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Steps */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  index <= currentStepIndex
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {index < currentStepIndex ? <Check className="w-5 h-5" /> : index + 1}
                </div>
                <div className={`mt-2 text-xs text-center max-w-24 ${
                  index === currentStepIndex ? 'font-semibold text-blue-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-1 mx-2 ${
                  index < currentStepIndex ? 'bg-blue-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow p-8">
        {currentStep === 'indexa' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">📊 Indexa Capital</h2>
            <p className="text-gray-600 mb-6">
              Los datos de Indexa Capital ya están cargados desde el CSV que proporcionaste.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-900 mb-2">✅ Datos Completos</h3>
              <ul className="text-green-800 text-sm space-y-1">
                <li>• 12 fondos Vanguard/iShares</li>
                <li>• Inversión total: €181,000</li>
                <li>• Valor actual: €215,867</li>
                <li>• P&L: +€34,867 (+19.27%)</li>
              </ul>
            </div>
          </div>
        )}

        {currentStep === 'bankinter' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">💼 Bankinter - ETFs</h2>
            <p className="text-gray-600 mb-6">
              Introduce los datos de compra de tus ETFs en Bankinter.
            </p>

            <div className="space-y-6">
              {/* XRS2 */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-lg mb-4">XRS2 - Russell 2000 ETF</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Participaciones
                    </label>
                    <input
                      type="number"
                      value={data.bankinter.xrs2Shares}
                      onChange={(e) => updateBankinter('xrs2Shares', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="35"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio medio de compra (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.bankinter.xrs2AvgPrice}
                      onChange={(e) => updateBankinter('xrs2AvgPrice', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha de compra
                    </label>
                    <input
                      type="date"
                      value={data.bankinter.xrs2PurchaseDate}
                      onChange={(e) => updateBankinter('xrs2PurchaseDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Inversión total: €{(data.bankinter.xrs2Shares * data.bankinter.xrs2AvgPrice).toFixed(2)}
                </div>
              </div>

              {/* EXXV */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-lg mb-4">EXXV - World ETF</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Participaciones
                    </label>
                    <input
                      type="number"
                      value={data.bankinter.exxvShares}
                      onChange={(e) => updateBankinter('exxvShares', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio medio de compra (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.bankinter.exxvAvgPrice}
                      onChange={(e) => updateBankinter('exxvAvgPrice', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha de compra
                    </label>
                    <input
                      type="date"
                      value={data.bankinter.exxvPurchaseDate}
                      onChange={(e) => updateBankinter('exxvPurchaseDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Inversión total: €{(data.bankinter.exxvShares * data.bankinter.exxvAvgPrice).toFixed(2)}
                </div>
              </div>

              {/* EXXB */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-lg mb-4">EXXB - S&P 500 ETF</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Participaciones
                    </label>
                    <input
                      type="number"
                      value={data.bankinter.exxbShares}
                      onChange={(e) => updateBankinter('exxbShares', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio medio de compra (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.bankinter.exxbAvgPrice}
                      onChange={(e) => updateBankinter('exxbAvgPrice', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha de compra
                    </label>
                    <input
                      type="date"
                      value={data.bankinter.exxbPurchaseDate}
                      onChange={(e) => updateBankinter('exxbPurchaseDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Inversión total: €{(data.bankinter.exxbShares * data.bankinter.exxbAvgPrice).toFixed(2)}
                </div>
              </div>

              {/* EXXY */}
              <div>
                <h3 className="font-semibold text-lg mb-4">EXXY - Eurostoxx 600 ETF</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Participaciones
                    </label>
                    <input
                      type="number"
                      value={data.bankinter.exxyShares}
                      onChange={(e) => updateBankinter('exxyShares', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio medio de compra (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.bankinter.exxyAvgPrice}
                      onChange={(e) => updateBankinter('exxyAvgPrice', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha de compra
                    </label>
                    <input
                      type="date"
                      value={data.bankinter.exxyPurchaseDate}
                      onChange={(e) => updateBankinter('exxyPurchaseDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Inversión total: €{(data.bankinter.exxyShares * data.bankinter.exxyAvgPrice).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'andbank' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">🏦 Andbank</h2>
            <p className="text-gray-600 mb-6">
              Introduce los datos de tu fondo WF Euro Credit y liquidez.
            </p>

            <div className="space-y-6">
              <div className="border-b pb-6">
                <h3 className="font-semibold text-lg mb-4">WF Euro Credit Fund</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Inversión total inicial (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.andbank.wfCreditTotalCost}
                      onChange={(e) => updateAndbank('wfCreditTotalCost', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor actual (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.andbank.wfCreditCurrentValue}
                      onChange={(e) => updateAndbank('wfCreditCurrentValue', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="174000.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha de compra
                    </label>
                    <input
                      type="date"
                      value={data.andbank.wfCreditPurchaseDate}
                      onChange={(e) => updateAndbank('wfCreditPurchaseDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">P&L:</span>
                      <span className={`font-semibold ${
                        data.andbank.wfCreditCurrentValue - data.andbank.wfCreditTotalCost >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}>
                        €{(data.andbank.wfCreditCurrentValue - data.andbank.wfCreditTotalCost).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rentabilidad:</span>
                      <span className={`font-semibold ${
                        data.andbank.wfCreditCurrentValue - data.andbank.wfCreditTotalCost >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}>
                        {data.andbank.wfCreditTotalCost > 0
                          ? ((data.andbank.wfCreditCurrentValue - data.andbank.wfCreditTotalCost) / data.andbank.wfCreditTotalCost * 100).toFixed(2)
                          : '0.00'
                        }%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Liquidez en Andbank</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Efectivo disponible (€)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.andbank.liquidez}
                    onChange={(e) => updateAndbank('liquidez', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="183188.00"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'oro' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">💰 Oro Físico</h2>
            <p className="text-gray-600 mb-6">
              Introduce los datos de tu inversión en oro físico.
            </p>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gramos totales de oro
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.oro.gramos}
                    onChange={(e) => updateOro('gramos', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio de compra promedio (€/gramo)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.oro.precioCompraPromedio}
                    onChange={(e) => updateOro('precioCompraPromedio', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Inversión total (€)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.oro.totalInvertido}
                    onChange={(e) => updateOro('totalInvertido', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Valor actual (€)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={data.oro.valorActual}
                    onChange={(e) => updateOro('valorActual', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="36409.00"
                  />
                </div>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <div className="text-sm">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-600">P&L:</span>
                    <span className={`font-semibold ${
                      data.oro.valorActual - data.oro.totalInvertido >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}>
                      €{(data.oro.valorActual - data.oro.totalInvertido).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rentabilidad:</span>
                    <span className={`font-semibold ${
                      data.oro.valorActual - data.oro.totalInvertido >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}>
                      {data.oro.totalInvertido > 0
                        ? ((data.oro.valorActual - data.oro.totalInvertido) / data.oro.totalInvertido * 100).toFixed(2)
                        : '0.00'
                      }%
                    </span>
                  </div>
                  {data.oro.gramos > 0 && (
                    <div className="flex justify-between mt-1">
                      <span className="text-gray-600">Precio actual estimado (€/g):</span>
                      <span className="font-medium">
                        €{(data.oro.valorActual / data.oro.gramos).toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'cripto' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">₿ Criptomonedas</h2>
            <p className="text-gray-600 mb-6">
              Introduce los datos de tus inversiones en Bitcoin y Ethereum.
            </p>

            <div className="space-y-6">
              {/* Bitcoin */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center">
                  <span className="text-orange-500 mr-2">₿</span> Bitcoin (BTC)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cantidad de BTC
                    </label>
                    <input
                      type="number"
                      step="0.00000001"
                      value={data.cripto.btcCantidad}
                      onChange={(e) => updateCripto('btcCantidad', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00000000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio de compra promedio (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.cripto.btcPrecioCompraPromedio}
                      onChange={(e) => updateCripto('btcPrecioCompraPromedio', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Inversión total en BTC (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.cripto.btcTotalInvertido}
                      onChange={(e) => updateCripto('btcTotalInvertido', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              {/* Ethereum */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center">
                  <span className="text-purple-500 mr-2">Ξ</span> Ethereum (ETH)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cantidad de ETH
                    </label>
                    <input
                      type="number"
                      step="0.00000001"
                      value={data.cripto.ethCantidad}
                      onChange={(e) => updateCripto('ethCantidad', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00000000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio de compra promedio (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.cripto.ethPrecioCompraPromedio}
                      onChange={(e) => updateCripto('ethPrecioCompraPromedio', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Inversión total en ETH (€)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={data.cripto.ethTotalInvertido}
                      onChange={(e) => updateCripto('ethTotalInvertido', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              {/* Fuente de actualización */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Fuente de Actualización Diaria</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL o método de actualización (API, exchange, etc.)
                  </label>
                  <input
                    type="text"
                    value={data.cripto.fuenteActualizacion}
                    onChange={(e) => updateCripto('fuenteActualizacion', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="ej: CoinGecko API, Binance, Kraken, etc."
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Puedes proporcionar la URL de una API pública o el nombre del exchange que usas
                  </p>
                </div>
              </div>

              {/* Resumen */}
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold mb-2">Resumen Cripto</h4>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Inversión total:</span>
                    <span className="font-medium">
                      €{(data.cripto.btcTotalInvertido + data.cripto.ethTotalInvertido).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>• BTC: €{data.cripto.btcTotalInvertido.toFixed(2)}</span>
                    <span>• ETH: €{data.cripto.ethTotalInvertido.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'review' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">📋 Revisión de Datos</h2>
            <p className="text-gray-600 mb-6">
              Revisa todos los datos antes de guardar. Puedes volver atrás para hacer cambios.
            </p>

            <div className="space-y-4">
              {/* Indexa */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">📊 Indexa Capital</h3>
                <p className="text-sm text-gray-600">12 fondos cargados desde CSV</p>
                <div className="mt-2 text-sm">
                  <div className="flex justify-between">
                    <span>Inversión:</span>
                    <span className="font-medium">€181,000.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valor actual:</span>
                    <span className="font-medium">€215,867.00</span>
                  </div>
                </div>
              </div>

              {/* Bankinter */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">💼 Bankinter</h3>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>XRS2:</span>
                    <span className="font-medium">
                      {data.bankinter.xrs2Shares} × €{data.bankinter.xrs2AvgPrice} =
                      €{(data.bankinter.xrs2Shares * data.bankinter.xrs2AvgPrice).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>EXXV:</span>
                    <span className="font-medium">
                      {data.bankinter.exxvShares} × €{data.bankinter.exxvAvgPrice} =
                      €{(data.bankinter.exxvShares * data.bankinter.exxvAvgPrice).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>EXXB:</span>
                    <span className="font-medium">
                      {data.bankinter.exxbShares} × €{data.bankinter.exxbAvgPrice} =
                      €{(data.bankinter.exxbShares * data.bankinter.exxbAvgPrice).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>EXXY:</span>
                    <span className="font-medium">
                      {data.bankinter.exxyShares} × €{data.bankinter.exxyAvgPrice} =
                      €{(data.bankinter.exxyShares * data.bankinter.exxyAvgPrice).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-1 mt-1">
                    <span className="font-semibold">Total inversión:</span>
                    <span className="font-semibold">
                      €{(
                        data.bankinter.xrs2Shares * data.bankinter.xrs2AvgPrice +
                        data.bankinter.exxvShares * data.bankinter.exxvAvgPrice +
                        data.bankinter.exxbShares * data.bankinter.exxbAvgPrice +
                        data.bankinter.exxyShares * data.bankinter.exxyAvgPrice
                      ).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Andbank */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">🏦 Andbank</h3>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>WF Euro Credit (inversión):</span>
                    <span className="font-medium">€{data.andbank.wfCreditTotalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>WF Euro Credit (valor actual):</span>
                    <span className="font-medium">€{data.andbank.wfCreditCurrentValue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Liquidez:</span>
                    <span className="font-medium">€{data.andbank.liquidez.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Oro */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">💰 Oro Físico</h3>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>Gramos:</span>
                    <span className="font-medium">{data.oro.gramos.toFixed(2)} g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Inversión total:</span>
                    <span className="font-medium">€{data.oro.totalInvertido.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valor actual:</span>
                    <span className="font-medium">€{data.oro.valorActual.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Cripto */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">₿ Criptomonedas</h3>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>BTC:</span>
                    <span className="font-medium">
                      {data.cripto.btcCantidad.toFixed(8)} BTC (€{data.cripto.btcTotalInvertido.toFixed(2)})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>ETH:</span>
                    <span className="font-medium">
                      {data.cripto.ethCantidad.toFixed(8)} ETH (€{data.cripto.ethTotalInvertido.toFixed(2)})
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-1 mt-1">
                    <span className="font-semibold">Inversión total cripto:</span>
                    <span className="font-semibold">
                      €{(data.cripto.btcTotalInvertido + data.cripto.ethTotalInvertido).toFixed(2)}
                    </span>
                  </div>
                  {data.cripto.fuenteActualizacion && (
                    <div className="text-xs text-gray-500 mt-2">
                      Fuente: {data.cripto.fuenteActualizacion}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">✅ Listo para Guardar</h4>
              <p className="text-sm text-green-800">
                Los datos se guardarán en localStorage y estarán disponibles para el tracking de performance.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t">
          <button
            onClick={handlePrevious}
            disabled={currentStepIndex === 0}
            className="px-6 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>

          <div className="flex gap-3">
            {currentStep === 'review' ? (
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Guardar Datos
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
