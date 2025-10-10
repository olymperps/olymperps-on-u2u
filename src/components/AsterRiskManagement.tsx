'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

export function AsterRiskManagement() {
  const { isConnected } = useAccount()
  const [selectedPosition, setSelectedPosition] = useState<string>('')

  const mockPositions = [
    { id: '1', symbol: 'BTC', side: 'Long', size: '0.5', entryPrice: '50000', leverage: '10x', pnl: '+2500', margin: '2500' },
    { id: '2', symbol: 'ETH', side: 'Short', size: '2.0', entryPrice: '3000', leverage: '5x', pnl: '-1200', margin: '1200' },
    { id: '3', symbol: 'U2U', side: 'Long', size: '1000', entryPrice: '1.0', leverage: '20x', pnl: '+500', margin: '50' }
  ]

  const riskMetrics = {
    portfolioValue: 15000,
    totalMargin: 3750,
    totalExposure: 112500,
    riskScore: 65,
    riskLevel: 'Medium',
    correlationRisk: 25,
    volatilityRisk: 30,
    liquidityRisk: 10
  }

  const handleLiquidate = (positionId: string) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement position liquidation
    console.log('Liquidate position:', positionId)
  }

  const handlePartialLiquidate = (positionId: string) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement partial liquidation
    console.log('Partial liquidate position:', positionId)
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Advanced Risk Management</h2>
        <p className="text-sm text-base-content/60">Isolated margin, partial liquidation, and insurance fund</p>
        
        {/* Risk Metrics */}
        <div className="card bg-base-200 shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title text-sm">Portfolio Risk Metrics</h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Portfolio Value:</span>
                  <span className="font-bold">${riskMetrics.portfolioValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Margin:</span>
                  <span className="font-bold">${riskMetrics.totalMargin.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Exposure:</span>
                  <span className="font-bold">${riskMetrics.totalExposure.toLocaleString()}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Risk Score:</span>
                  <span className={`font-bold ${
                    riskMetrics.riskScore < 30 ? 'text-success' : 
                    riskMetrics.riskScore < 70 ? 'text-warning' : 'text-error'
                  }`}>
                    {riskMetrics.riskScore}/100
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Risk Level:</span>
                  <span className={`font-bold ${
                    riskMetrics.riskLevel === 'Low' ? 'text-success' : 
                    riskMetrics.riskLevel === 'Medium' ? 'text-warning' : 'text-error'
                  }`}>
                    {riskMetrics.riskLevel}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Correlation Risk:</span>
                  <span className="font-bold">{riskMetrics.correlationRisk}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Breakdown */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm">Risk Breakdown</h3>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm">Volatility Risk</span>
              <div className="flex items-center gap-2">
                <progress className="progress progress-warning w-20" value={riskMetrics.volatilityRisk} max="100"></progress>
                <span className="text-xs">{riskMetrics.volatilityRisk}%</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm">Correlation Risk</span>
              <div className="flex items-center gap-2">
                <progress className="progress progress-info w-20" value={riskMetrics.correlationRisk} max="100"></progress>
                <span className="text-xs">{riskMetrics.correlationRisk}%</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm">Liquidity Risk</span>
              <div className="flex items-center gap-2">
                <progress className="progress progress-success w-20" value={riskMetrics.liquidityRisk} max="100"></progress>
                <span className="text-xs">{riskMetrics.liquidityRisk}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Positions */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm">Open Positions</h3>
          
          {mockPositions.map((position) => (
            <div key={position.id} className="card bg-base-200 shadow-sm">
              <div className="card-body p-3">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{position.symbol}</span>
                    <span className={`badge badge-sm ${
                      position.side === 'Long' ? 'badge-success' : 'badge-error'
                    }`}>
                      {position.side}
                    </span>
                  </div>
                  <span className="text-xs">{position.leverage}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Size:</span>
                      <span>{position.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Entry:</span>
                      <span>${position.entryPrice}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>PnL:</span>
                      <span className={`font-bold ${
                        position.pnl.startsWith('+') ? 'text-success' : 'text-error'
                      }`}>
                        {position.pnl}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Margin:</span>
                      <span>${position.margin}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-2">
                  <button
                    className="btn btn-warning btn-xs flex-1"
                    onClick={() => handlePartialLiquidate(position.id)}
                    disabled={!isConnected}
                  >
                    Partial Liquidate
                  </button>
                  <button
                    className="btn btn-error btn-xs flex-1"
                    onClick={() => handleLiquidate(position.id)}
                    disabled={!isConnected}
                  >
                    Liquidate
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Insurance Fund */}
        <div className="card bg-base-200 shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title text-sm">Insurance Fund</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Total Fund:</span>
                <span className="text-success font-bold">$1,250,000</span>
              </div>
              <div className="flex justify-between">
                <span>Used Fund:</span>
                <span className="text-warning font-bold">$125,000</span>
              </div>
              <div className="flex justify-between">
                <span>Available Fund:</span>
                <span className="text-success font-bold">$1,125,000</span>
              </div>
              <div className="flex justify-between">
                <span>Utilization:</span>
                <span className="text-info font-bold">10%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Controls */}
        <div className="alert alert-warning">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
          </svg>
          <span className="text-xs">Advanced risk controls protect your positions</span>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Isolated margin management</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Partial liquidation system</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Dynamic margin requirements</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Risk scoring</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Portfolio risk assessment</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Insurance fund</span>
          </div>
        </div>
      </div>
    </div>
  )
}
