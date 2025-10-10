'use client'

import { useState } from 'react'
import { HyperLiquidTradingPanel } from '@/components/HyperLiquidTradingPanel'
import { OnChainOrderBook } from '@/components/OnChainOrderBook'
import { RiskManagementPanel } from '@/components/RiskManagementPanel'
import { PositionsTable } from '@/components/PositionsTable'
import { PriceDisplay } from '@/components/PriceDisplay'
import { ContractInfo } from '@/components/ContractInfo'
import BottomBar from '@/components/BottomBar'
import { TRADING_PAIRS } from '@/lib/config'

export default function HyperLiquidStylePage() {
  const [selectedPair, setSelectedPair] = useState(TRADING_PAIRS[0].symbol)

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">HyperLiquid-Style Perpetual Trading</h1>
          <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">
            Advanced perpetual futures on U2U Network with on-chain CLOB, 1-day moving average oracle, and risk management
          </p>

          {/* Price Ticker */}
          <div className="bg-blue-50 rounded-lg p-4 md:p-6 mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold text-blue-800 mb-4">📊 Price Ticker</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {TRADING_PAIRS.map(pair => (
                <div key={pair.symbol} className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-gray-800">{pair.id}</h3>
                      <PriceDisplay symbol={pair.symbol} />
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">24h Change</div>
                      <div className="text-green-600 font-semibold">+2.5%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trading Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Left Column - Trading Panels */}
            <div className="lg:col-span-1 space-y-4 md:space-y-6">
              <div className="bg-green-50 rounded-lg p-4 md:p-6">
                <h2 className="text-lg md:text-xl font-semibold text-green-800 mb-4">💹 Trading Panel</h2>
                <HyperLiquidTradingPanel 
                  selectedPair={selectedPair}
                  onPairChange={setSelectedPair}
                />
              </div>
              
              <div className="bg-red-50 rounded-lg p-4 md:p-6">
                <h2 className="text-lg md:text-xl font-semibold text-red-800 mb-4">⚠️ Risk Management</h2>
                <RiskManagementPanel 
                  selectedPair={selectedPair}
                />
              </div>
            </div>

            {/* Middle Column - Order Book */}
            <div className="lg:col-span-2">
              <div className="bg-purple-50 rounded-lg p-4 md:p-6">
                <h2 className="text-lg md:text-xl font-semibold text-purple-800 mb-4">📈 On-Chain Order Book</h2>
                <OnChainOrderBook symbol={selectedPair} />
              </div>
            </div>

            {/* Right Column - Positions and Info */}
            <div className="lg:col-span-1 space-y-4 md:space-y-6">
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
