'use client'

import { useState } from 'react'
import { TradingPanel } from '@/components/TradingPanel'
import { PositionsTable } from '@/components/PositionsTable'
import { OrderBook } from '@/components/OrderBook'
import { PriceDisplay } from '@/components/PriceDisplay'
import { ContractInfo } from '@/components/ContractInfo'
import BottomBar from '@/components/BottomBar'
import { TRADING_PAIRS } from '@/lib/config'

export default function SimpleTradePage() {
  const [selectedPair, setSelectedPair] = useState(TRADING_PAIRS[0].symbol)

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Simple Perpetual Trading</h1>
          <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">
            Trade perpetual futures on U2U Network with Orochi Oracle price feeds
          </p>

          {/* Price Ticker */}
          <div className="bg-blue-50 rounded-lg p-4 md:p-6 mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold text-blue-800 mb-4">📊 Price Ticker</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {TRADING_PAIRS.map(pair => (
                <div key={pair.symbol} className="bg-white rounded-lg p-3 md:p-4 shadow-sm">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-gray-800 text-sm md:text-base">{pair.id}</h3>
                      <PriceDisplay symbol={pair.symbol} />
                    </div>
                    <div className="text-right">
                      <div className="text-xs md:text-sm text-gray-500">24h Change</div>
                      <div className="text-green-600 font-semibold text-sm md:text-base">+2.5%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trading Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Left Column - Trading Panel */}
            <div className="lg:col-span-1">
              <div className="bg-green-50 rounded-lg p-4 md:p-6">
                <h2 className="text-lg md:text-xl font-semibold text-green-800 mb-4">💹 Trading Panel</h2>
                <TradingPanel 
                  selectedPair={selectedPair}
                  onPairChange={setSelectedPair}
                />
              </div>
            </div>

            {/* Right Column - Order Book and Positions */}
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <div className="bg-purple-50 rounded-lg p-4 md:p-6">
                <h2 className="text-lg md:text-xl font-semibold text-purple-800 mb-4">📈 Order Book</h2>
                <OrderBook />
              </div>
              
              <div className="bg-orange-50 rounded-lg p-4 md:p-6">
                <h2 className="text-lg md:text-xl font-semibold text-orange-800 mb-4">📋 Positions</h2>
                <PositionsTable />
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 md:p-6">
                <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">📄 Contract Info</h2>
                <ContractInfo />
              </div>
            </div>
          </div>

          {/* Footer */}
          <BottomBar />
        </div>
      </div>
    </div>
  );
}
