'use client'

import Link from 'next/link'
import BottomBar from '@/components/BottomBar'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">OlymPerps DEX</h1>
          <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">
            Advanced Perpetual Futures Trading on U2U Network
          </p>

          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 md:p-8 mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">🚀 Choose Your Trading Experience</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              <Link href="/simple-trade" className="btn btn-outline btn-lg w-full text-sm md:text-base">
                Simple Trading
              </Link>
              <Link href="/hyperliquid-style" className="btn btn-primary btn-lg w-full text-sm md:text-base">
                HyperLiquid-Style
              </Link>
              <Link href="/aster-style" className="btn btn-accent btn-lg w-full text-sm md:text-base">
                Aster-Style
              </Link>
              <Link href="/olymperps-trade" className="btn btn-secondary btn-lg w-full text-sm md:text-base">
                OlymPerps
              </Link>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {/* Simple Trading Features */}
            <div className="bg-green-50 rounded-lg p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-green-800 mb-3">Simple Trading</h3>
              <p className="text-green-700 mb-4 text-sm md:text-base">
                Easy-to-use perpetual futures trading interface
              </p>
              <ul className="text-xs md:text-sm text-green-600 space-y-1 md:space-y-2 mb-4">
                <li>• User-friendly trading interface</li>
                <li>• Basic order book</li>
                <li>• Position management</li>
                <li>• Token balance display</li>
                <li>• Orochi Oracle integration</li>
                <li>• U2U Network support</li>
                <li>• Wallet connection</li>
              </ul>
              <Link href="/simple-trade" className="btn btn-outline btn-sm w-full text-xs md:text-sm">
                Start Trading
              </Link>
            </div>
            
            {/* HyperLiquid-Style Features */}
            <div className="bg-blue-50 rounded-lg p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-blue-800 mb-3">HyperLiquid-Style Trading</h3>
              <p className="text-blue-700 mb-4 text-sm md:text-base">
                Advanced perpetual futures with professional-grade features
              </p>
              <ul className="text-xs md:text-sm text-blue-600 space-y-1 md:space-y-2 mb-4">
                <li>• On-chain CLOB with high-speed matching</li>
                <li>• 1-day moving average oracle</li>
                <li>• Advanced risk management</li>
                <li>• Partial liquidation system</li>
                <li>• Funding rate mechanism</li>
                <li>• Insurance fund</li>
                <li>• Permissionless market deployment</li>
              </ul>
              <Link href="/hyperliquid-style" className="btn btn-primary btn-sm w-full text-xs md:text-sm">
                Start Trading
              </Link>
            </div>

            {/* Aster-Style Features */}
            <div className="bg-purple-50 rounded-lg p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-purple-800 mb-3">Aster-Style Trading</h3>
              <p className="text-purple-700 mb-4 text-sm md:text-base">
                Advanced perpetual futures with Simple Mode and Pro Mode
              </p>
              <ul className="text-xs md:text-sm text-purple-600 space-y-1 md:space-y-2 mb-4">
                <li>• Simple Mode: 1-click, MEV-free, up to 1000x</li>
                <li>• Pro Mode: Order book, hidden orders, grid trading</li>
                <li>• Yield-bearing collateral support</li>
                <li>• Multi-oracle integration (Pyth, Chainlink, Binance)</li>
                <li>• Advanced risk management</li>
                <li>• High-performance on-chain CLOB</li>
                <li>• Multi-chain ready</li>
              </ul>
              <Link href="/aster-style" className="btn btn-accent btn-sm w-full text-xs md:text-sm">
                Start Trading
              </Link>
            </div>

            {/* OlymPerps Features */}
            <div className="bg-orange-50 rounded-lg p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-orange-800 mb-3">OlymPerps Trading</h3>
              <p className="text-orange-700 mb-4 text-sm md:text-base">
                Ultimate trading experience combining all best features
              </p>
              <ul className="text-xs md:text-sm text-orange-600 space-y-1 md:space-y-2 mb-4">
                <li>• 3 Trading Modes: Simple, Pro, Advanced</li>
                <li>• Multi-Oracle System: 5 data sources</li>
                <li>• MEV Protection & High-speed CLOB</li>
                <li>• Yield-bearing collateral & Grid trading</li>
                <li>• Partial liquidation & Insurance fund</li>
                <li>• Advanced risk management</li>
                <li>• Real-time portfolio monitoring</li>
              </ul>
              <Link href="/olymperps-trade" className="btn btn-secondary btn-sm w-full text-xs md:text-sm">
                Start Trading
              </Link>
            </div>
          </div>

          {/* Contract Info */}
          <div className="bg-gray-50 rounded-lg p-4 md:p-6 mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">📋 Deployed Contracts</h2>
            <p className="text-gray-600 mb-6 text-sm md:text-base">
              All contracts are deployed on U2U Testnet and ready for trading
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <div className="bg-white rounded-lg p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg mb-3 text-gray-800">OlymPerps Contracts</h3>
                <ul className="text-xs md:text-sm text-gray-600 space-y-1">
                  <li>• OlymPerpsCore</li>
                  <li>• OlymPerpsOracle</li>
                  <li>• OlymPerpsCLOB</li>
                  <li>• Multi-Oracle System</li>
                  <li>• Risk Management</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg mb-3 text-gray-800">HyperLiquid-Style Contracts</h3>
                <ul className="text-xs md:text-sm text-gray-600 space-y-1">
                  <li>• MovingAverageOracle</li>
                  <li>• OnChainCLOB</li>
                  <li>• RiskEngine</li>
                  <li>• PermissionlessMarketDeployment</li>
                  <li>• HyperLiquidStylePerps</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg mb-3 text-gray-800">Aster-Style Contracts</h3>
                <ul className="text-xs md:text-sm text-gray-600 space-y-1">
                  <li>• MultiOracleAggregator</li>
                  <li>• YieldBearingCollateral</li>
                  <li>• HighPerformanceCLOB</li>
                  <li>• AdvancedRiskEngine</li>
                  <li>• AsterStylePerps</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg mb-3 text-gray-800">Legacy Contracts</h3>
                <ul className="text-xs md:text-sm text-gray-600 space-y-1">
                  <li>• PerpsDex</li>
                  <li>• USDC Token</li>
                  <li>• Oracle</li>
                  <li>• MarginManager</li>
                  <li>• PerpetualMarket</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-yellow-50 rounded-lg p-4 md:p-6">
            <h2 className="text-xl md:text-2xl font-semibold text-yellow-800 mb-4">🛠️ Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <Link href="/usdc-test" className="btn btn-warning w-full text-sm md:text-base">
                🪙 USDC Faucet
              </Link>
              <Link href="/mobile-menu-test" className="btn btn-info w-full text-sm md:text-base">
                📱 Mobile Menu Test
              </Link>
              <a href="https://testnet.u2uscan.xyz" target="_blank" rel="noopener noreferrer" className="btn btn-neutral w-full text-sm md:text-base">
                🔍 U2U Explorer
              </a>
            </div>
          </div>

          {/* Footer */}
          <BottomBar />
        </div>
      </div>
    </div>
  );
}
