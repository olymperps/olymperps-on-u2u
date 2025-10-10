'use client'

import { useState } from 'react'
import { OlymPerpsSimpleMode } from '@/components/OlymPerpsSimpleMode'
import { OlymPerpsProMode } from '@/components/OlymPerpsProMode'
import { OlymPerpsAdvancedMode } from '@/components/OlymPerpsAdvancedMode'
import { OlymPerpsOracle } from '@/components/OlymPerpsOracle'
import { OlymPerpsRiskManagement } from '@/components/OlymPerpsRiskManagement'
import { AllTokenBalances } from '@/components/TokenBalance'

export default function OlymPerpsTrade() {
  const [selectedPair, setSelectedPair] = useState('BTC')
  const [activeTab, setActiveTab] = useState('simple')

  const tabs = [
    { id: 'simple', label: 'Simple Mode', icon: '🚀' },
    { id: 'pro', label: 'Pro Mode', icon: '📊' },
    { id: 'advanced', label: 'Advanced', icon: '⚡' },
    { id: 'oracle', label: 'Oracle', icon: '🔮' },
    { id: 'risk', label: 'Risk', icon: '🛡️' }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'simple':
        return <OlymPerpsSimpleMode selectedPair={selectedPair} onPairChange={setSelectedPair} />
      case 'pro':
        return <OlymPerpsProMode selectedPair={selectedPair} onPairChange={setSelectedPair} />
      case 'advanced':
        return <OlymPerpsAdvancedMode selectedPair={selectedPair} onPairChange={setSelectedPair} />
      case 'oracle':
        return <OlymPerpsOracle selectedPair={selectedPair} />
      case 'risk':
        return <OlymPerpsRiskManagement selectedPair={selectedPair} />
      default:
        return <OlymPerpsSimpleMode selectedPair={selectedPair} onPairChange={setSelectedPair} />
    }
  }

  return (
    <div className="min-h-screen bg-base-100">

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            OlymPerps Trading Platform
          </h1>
          <p className="text-lg text-base-content/70 max-w-3xl mx-auto">
            The ultimate perpetual futures trading experience combining the best features of 
            HyperLiquid, Simple, and Aster trading styles with advanced risk management and 
            multi-oracle price aggregation.
          </p>
        </div>

        {/* Token Balances */}
        <div className="mb-8">
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Wallet Balances</h2>
              <AllTokenBalances />
            </div>
          </div>
        </div>

        {/* Trading Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column - Trading Panel */}
          <div className="lg:col-span-3">
            {/* Tab Navigation */}
            <div className="tabs tabs-boxed mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`tab tab-lg ${activeTab === tab.id ? 'tab-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {renderTabContent()}
          </div>

          {/* Right Column - Market Data & Info */}
          <div className="space-y-6">
            {/* Market Overview */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-lg">Market Overview</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">BTC/USD</span>
                    <div className="text-right">
                      <div className="font-semibold">$50,000</div>
                      <div className="text-xs text-success">+2.5%</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">ETH/USD</span>
                    <div className="text-right">
                      <div className="font-semibold">$3,150</div>
                      <div className="text-xs text-error">-1.2%</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">U2U/USD</span>
                    <div className="text-right">
                      <div className="font-semibold">$0.25</div>
                      <div className="text-xs text-success">+5.8%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trading Stats */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-lg">Trading Stats</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">24h Volume</span>
                    <span className="font-semibold">$2.5M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Open Interest</span>
                    <span className="font-semibold">$15.8M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Total Trades</span>
                    <span className="font-semibold">1,247</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Active Users</span>
                    <span className="font-semibold">89</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-lg">OlymPerps Features</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>3 Trading Modes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>Multi-Oracle System</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>MEV Protection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>Yield-Bearing Collateral</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>Partial Liquidation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>Insurance Fund</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>Grid Trading</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-success">✅</span>
                    <span>Risk Management</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-lg">Quick Actions</h2>
                <div className="space-y-2">
                  <button className="btn btn-primary btn-sm w-full">
                    📊 View Positions
                  </button>
                  <button className="btn btn-secondary btn-sm w-full">
                    📈 View Orders
                  </button>
                  <button className="btn btn-accent btn-sm w-full">
                    ⚡ Grid Trading
                  </button>
                  <button className="btn btn-outline btn-sm w-full">
                    🛡️ Risk Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-16">
          <aside>
            <p className="font-bold">
              OlymPerps - Ultimate Perpetual DEX on U2U Network
            </p>
            <p>Powered by SSID • Built with Next.js & DaisyUI</p>
            <p className="text-sm text-base-content/60">Copyright © 2025 - All rights reserved</p>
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
    </div>
  )
}
