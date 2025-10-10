'use client'

import { useState } from 'react'
import { AsterSimpleMode } from '@/components/AsterSimpleMode'
import { AsterProMode } from '@/components/AsterProMode'
import { AsterYieldCollateral } from '@/components/AsterYieldCollateral'
import { AsterMultiOracle } from '@/components/AsterMultiOracle'
import { AsterRiskManagement } from '@/components/AsterRiskManagement'
import { AsterGridTrading } from '@/components/AsterGridTrading'
import { PriceDisplay } from '@/components/PriceDisplay'
import { ContractInfo } from '@/components/ContractInfo'
import { TRADING_PAIRS } from '@/lib/config'

export default function AsterStylePage() {
  const [selectedPair, setSelectedPair] = useState(TRADING_PAIRS[0].symbol)
  const [activeTab, setActiveTab] = useState<'simple' | 'pro' | 'yield' | 'oracle' | 'risk' | 'grid'>('simple')

  return (
    <div className="min-h-screen bg-base-100">

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Aster-Style Perpetual Trading</h1>
          <p className="text-base-content/60">
            Advanced perpetual futures with Simple Mode (1-click, MEV-free, up to 1000x leverage) and Pro Mode (order book, hidden orders, grid trading)
          </p>
        </div>

        {/* Price Ticker */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {TRADING_PAIRS.map(pair => (
            <div key={pair.symbol} className="card bg-base-200 shadow-sm">
              <div className="card-body p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold">{pair.id}</h3>
                    <PriceDisplay symbol={pair.symbol} />
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-base-content/60">24h Change</div>
                    <div className="text-success">+2.5%</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trading Mode Tabs */}
        <div className="tabs tabs-boxed mb-8">
          <button 
            className={`tab ${activeTab === 'simple' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('simple')}
          >
            Simple Mode
          </button>
          <button 
            className={`tab ${activeTab === 'pro' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('pro')}
          >
            Pro Mode
          </button>
          <button 
            className={`tab ${activeTab === 'yield' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('yield')}
          >
            Yield Collateral
          </button>
          <button 
            className={`tab ${activeTab === 'oracle' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('oracle')}
          >
            Multi Oracle
          </button>
          <button 
            className={`tab ${activeTab === 'risk' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('risk')}
          >
            Risk Management
          </button>
          <button 
            className={`tab ${activeTab === 'grid' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('grid')}
          >
            Grid Trading
          </button>
        </div>

        {/* Trading Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column - Trading Panels */}
          <div className="lg:col-span-1 space-y-6">
            {activeTab === 'simple' && (
              <AsterSimpleMode 
                selectedPair={selectedPair}
                onPairChange={setSelectedPair}
              />
            )}
            {activeTab === 'pro' && (
              <AsterProMode 
                selectedPair={selectedPair}
                onPairChange={setSelectedPair}
              />
            )}
            {activeTab === 'yield' && (
              <AsterYieldCollateral />
            )}
            {activeTab === 'oracle' && (
              <AsterMultiOracle />
            )}
            {activeTab === 'risk' && (
              <AsterRiskManagement />
            )}
            {activeTab === 'grid' && (
              <AsterGridTrading 
                selectedPair={selectedPair}
                onPairChange={setSelectedPair}
              />
            )}
          </div>

          {/* Middle Column - Order Book and Charts */}
          <div className="lg:col-span-2">
            {activeTab === 'simple' && (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">Simple Mode Trading</h2>
                  <p>1-click trading with MEV protection and high leverage up to 1000x</p>
                  <div className="alert alert-info">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span>Simple Mode provides instant execution with built-in MEV protection</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'pro' && (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">Pro Mode Trading</h2>
                  <p>Advanced order book with hidden orders and professional tools</p>
                  <div className="alert alert-warning">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                    </svg>
                    <span>Pro Mode requires understanding of order book mechanics</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'yield' && (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">Yield-Bearing Collateral</h2>
                  <p>Maximize capital efficiency with yield-bearing assets</p>
                  <div className="alert alert-success">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span>Earn yield on your collateral while trading</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'oracle' && (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">Multi-Oracle System</h2>
                  <p>Aggregated price feeds from Pyth, Chainlink, and Binance</p>
                  <div className="alert alert-info">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span>Multiple oracle sources ensure price accuracy and reliability</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'risk' && (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">Advanced Risk Management</h2>
                  <p>Isolated margin, partial liquidation, and insurance fund</p>
                  <div className="alert alert-error">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span>Advanced risk controls protect your positions</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'grid' && (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">Grid Trading</h2>
                  <p>Automated grid trading with customizable parameters</p>
                  <div className="alert alert-warning">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                    </svg>
                    <span>Grid trading requires careful parameter configuration</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Positions and Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card bg-base-200 shadow-sm">
              <div className="card-body p-4">
                <h3 className="card-title text-sm mb-2">Aster-Style Features</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Simple Mode:</span>
                    <span className="text-success">✓ 1-click trading</span>
                  </div>
                  <div className="flex justify-between">
                    <span>MEV Protection:</span>
                    <span className="text-success">✓ Enabled</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Max Leverage:</span>
                    <span className="text-warning">1000x</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pro Mode:</span>
                    <span className="text-success">✓ Order book</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hidden Orders:</span>
                    <span className="text-success">✓ Supported</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Grid Trading:</span>
                    <span className="text-success">✓ Available</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Yield Collateral:</span>
                    <span className="text-success">✓ Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Multi Oracle:</span>
                    <span className="text-success">✓ Pyth, Chainlink, Binance</span>
                  </div>
                </div>
              </div>
            </div>
            <ContractInfo />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-16">
        <aside>
          <p className="font-bold">
            OlymPerps - Advanced Perpetual DEX on U2U Network
          </p>
          <p>Powered by SSID • Built with Next.js & DaisyUI</p>
          <p className="text-sm text-base-content/60">Copyright © 2024 - All rights reserved</p>
        </aside>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a className="link link-hover">Docs</a>
            <a className="link link-hover">GitHub</a>
            <a className="link link-hover">Discord</a>
            <a className="link link-hover">Twitter</a>
          </div>
        </nav>
      </footer>
    </div>
  );
}
