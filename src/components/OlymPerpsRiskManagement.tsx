'use client'

import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'

interface OlymPerpsRiskManagementProps {
  selectedPair: string
}

export function OlymPerpsRiskManagement({ selectedPair }: OlymPerpsRiskManagementProps) {
  const { address } = useAccount()
  const [positions, setPositions] = useState([
    {
      id: 1,
      symbol: 'BTC',
      side: 'Long',
      size: 1000,
      entryPrice: 49500,
      currentPrice: 50000,
      leverage: 10,
      margin: 100,
      pnl: 50,
      marginRatio: 15.0,
      liquidationPrice: 45000,
      isActive: true
    },
    {
      id: 2,
      symbol: 'ETH',
      side: 'Short',
      size: 500,
      entryPrice: 3200,
      currentPrice: 3150,
      leverage: 5,
      margin: 100,
      pnl: 25,
      marginRatio: 20.0,
      liquidationPrice: 3400,
      isActive: true
    }
  ])

  const [riskSettings, setRiskSettings] = useState({
    maxLeverage: 100,
    maxPositionSize: 10000,
    stopLossPercentage: 5,
    takeProfitPercentage: 10,
    autoLiquidation: true,
    partialLiquidation: true
  })

  const [portfolioStats, setPortfolioStats] = useState({
    totalValue: 200,
    totalMargin: 200,
    totalPnl: 75,
    totalExposure: 1500,
    portfolioLeverage: 7.5,
    riskScore: 65
  })

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setPositions(prev => prev.map(pos => ({
        ...pos,
        currentPrice: pos.symbol === 'BTC' ? 50000 + (Math.random() - 0.5) * 1000 : 3150 + (Math.random() - 0.5) * 100,
        pnl: pos.side === 'Long' ? 
          (pos.currentPrice - pos.entryPrice) * pos.size / pos.entryPrice * pos.leverage :
          (pos.entryPrice - pos.currentPrice) * pos.size / pos.entryPrice * pos.leverage,
        marginRatio: pos.margin / (pos.margin + pos.pnl) * 100
      })))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price)
  }

  const getRiskColor = (ratio: number) => {
    if (ratio >= 20) return 'text-success'
    if (ratio >= 10) return 'text-warning'
    return 'text-error'
  }

  const getRiskBadge = (ratio: number) => {
    if (ratio >= 20) return 'badge-success'
    if (ratio >= 10) return 'badge-warning'
    return 'badge-error'
  }

  const handleClosePosition = (positionId: number) => {
    setPositions(prev => prev.map(pos => 
      pos.id === positionId ? { ...pos, isActive: false } : pos
    ))
  }

  const handleUpdateRiskSettings = (key: string, value: any) => {
    setRiskSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl">
          <span className="badge badge-warning">Risk Management</span>
          Portfolio & Position Monitoring
        </h2>
        <p className="text-base-content/70 mb-4">
          Advanced risk management with isolated margin, partial liquidation, and insurance fund
        </p>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-base-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary">
              {formatPrice(portfolioStats.totalValue)}
            </div>
            <div className="text-sm text-base-content/70">Total Value</div>
          </div>
          
          <div className="bg-base-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-success">
              {formatPrice(portfolioStats.totalPnl)}
            </div>
            <div className="text-sm text-base-content/70">Total PnL</div>
          </div>
          
          <div className="bg-base-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-warning">
              {portfolioStats.portfolioLeverage}x
            </div>
            <div className="text-sm text-base-content/70">Portfolio Leverage</div>
          </div>
          
          <div className="bg-base-200 rounded-lg p-4 text-center">
            <div className={`text-2xl font-bold ${getRiskColor(portfolioStats.riskScore)}`}>
              {portfolioStats.riskScore}%
            </div>
            <div className="text-sm text-base-content/70">Risk Score</div>
          </div>
        </div>

        {/* Active Positions */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Active Positions</h3>
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Side</th>
                  <th>Size</th>
                  <th>Entry Price</th>
                  <th>Current Price</th>
                  <th>Leverage</th>
                  <th>PnL</th>
                  <th>Margin Ratio</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {positions.filter(pos => pos.isActive).map(position => (
                  <tr key={position.id}>
                    <td>
                      <div className="font-semibold">{position.symbol}</div>
                    </td>
                    <td>
                      <div className={`badge ${position.side === 'Long' ? 'badge-success' : 'badge-error'}`}>
                        {position.side}
                      </div>
                    </td>
                    <td>{formatPrice(position.size)}</td>
                    <td>{formatPrice(position.entryPrice)}</td>
                    <td>{formatPrice(position.currentPrice)}</td>
                    <td>{position.leverage}x</td>
                    <td>
                      <div className={`font-semibold ${position.pnl >= 0 ? 'text-success' : 'text-error'}`}>
                        {formatPrice(position.pnl)}
                      </div>
                    </td>
                    <td>
                      <div className={`badge ${getRiskBadge(position.marginRatio)}`}>
                        {position.marginRatio.toFixed(1)}%
                      </div>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline btn-error"
                        onClick={() => handleClosePosition(position.id)}
                      >
                        Close
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risk Settings */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Risk Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Leverage</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                value={riskSettings.maxLeverage}
                onChange={(e) => handleUpdateRiskSettings('maxLeverage', parseInt(e.target.value))}
                min="1"
                max="1000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Position Size (USD)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                value={riskSettings.maxPositionSize}
                onChange={(e) => handleUpdateRiskSettings('maxPositionSize', parseInt(e.target.value))}
                min="100"
                max="100000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Stop Loss (%)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                value={riskSettings.stopLossPercentage}
                onChange={(e) => handleUpdateRiskSettings('stopLossPercentage', parseInt(e.target.value))}
                min="1"
                max="50"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Take Profit (%)</span>
              </label>
              <input
                type="number"
                className="input input-bordered"
                value={riskSettings.takeProfitPercentage}
                onChange={(e) => handleUpdateRiskSettings('takeProfitPercentage', parseInt(e.target.value))}
                min="1"
                max="100"
              />
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <label className="cursor-pointer label">
              <span className="label-text">Auto Liquidation</span>
              <input
                type="checkbox"
                className="toggle toggle-primary"
                checked={riskSettings.autoLiquidation}
                onChange={(e) => handleUpdateRiskSettings('autoLiquidation', e.target.checked)}
              />
            </label>

            <label className="cursor-pointer label">
              <span className="label-text">Partial Liquidation</span>
              <input
                type="checkbox"
                className="toggle toggle-primary"
                checked={riskSettings.partialLiquidation}
                onChange={(e) => handleUpdateRiskSettings('partialLiquidation', e.target.checked)}
              />
            </label>
          </div>
        </div>

        {/* Insurance Fund */}
        <div className="bg-base-200 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold mb-4">Insurance Fund</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-success">$1,250,000</div>
              <div className="text-sm text-base-content/70">Total Fund</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-info">$125,000</div>
              <div className="text-sm text-base-content/70">Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">90%</div>
              <div className="text-sm text-base-content/70">Utilization</div>
            </div>
          </div>
        </div>

        {/* Risk Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-base-200 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Portfolio Risk Metrics</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>VaR (95%):</span>
                <span className="text-warning">$45,000</span>
              </div>
              <div className="flex justify-between">
                <span>Max Drawdown:</span>
                <span className="text-error">$12,500</span>
              </div>
              <div className="flex justify-between">
                <span>Sharpe Ratio:</span>
                <span className="text-success">2.35</span>
              </div>
              <div className="flex justify-between">
                <span>Beta:</span>
                <span className="text-info">1.15</span>
              </div>
            </div>
          </div>

          <div className="bg-base-200 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Liquidation Risk</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Closest Liquidation:</span>
                <span className="text-warning">15.2%</span>
              </div>
              <div className="flex justify-between">
                <span>Avg Liquidation Price:</span>
                <span className="text-info">$47,250</span>
              </div>
              <div className="flex justify-between">
                <span>Liquidation Buffer:</span>
                <span className="text-success">$2,750</span>
              </div>
              <div className="flex justify-between">
                <span>Safety Margin:</span>
                <span className="text-success">5.5%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-6 p-4 bg-warning/10 rounded-lg">
          <h3 className="font-semibold text-warning mb-2">Risk Management Features</h3>
          <ul className="text-sm space-y-1">
            <li>✅ Isolated Margin - Position-specific risk</li>
            <li>✅ Partial Liquidation - 30-50% instead of 100%</li>
            <li>✅ Insurance Fund - Protection against losses</li>
            <li>✅ Real-time Monitoring - Continuous risk assessment</li>
            <li>✅ Auto Risk Management - Automated stop-loss/take-profit</li>
            <li>✅ Portfolio Analytics - Advanced risk metrics</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
