'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

interface OlymPerpsAdvancedModeProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function OlymPerpsAdvancedMode({ selectedPair, onPairChange }: OlymPerpsAdvancedModeProps) {
  const { isConnected } = useAccount()
  const [mode, setMode] = useState<'grid' | 'yield' | 'arbitrage'>('grid')
  const [gridSize, setGridSize] = useState('10')
  const [gridSpacing, setGridSpacing] = useState('100')
  const [totalSize, setTotalSize] = useState('')
  const [leverage, setLeverage] = useState('5')
  const [yieldToken, setYieldToken] = useState('ETH')
  const [yieldAmount, setYieldAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    setIsLoading(true)
    try {
      // TODO: Implement advanced trade
      console.log('Advanced trade submitted:', {
        pair: selectedPair,
        mode,
        gridSize,
        gridSpacing,
        totalSize,
        leverage,
        yieldToken,
        yieldAmount,
      })
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('Advanced strategy started successfully!')
    } catch (error) {
      console.error('Strategy failed:', error)
      alert('Strategy failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl">
          <span className="badge badge-accent">Advanced Mode</span>
          Grid Trading & Yield Strategies
        </h2>
        <p className="text-base-content/70 mb-4">
          Automated trading with grid strategies, yield farming, and arbitrage opportunities
        </p>

        {/* Mode Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Strategy Mode</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              className={`btn ${mode === 'grid' ? 'btn-accent' : 'btn-outline'}`}
              onClick={() => setMode('grid')}
            >
              Grid Trading
            </button>
            <button
              type="button"
              className={`btn ${mode === 'yield' ? 'btn-accent' : 'btn-outline'}`}
              onClick={() => setMode('yield')}
            >
              Yield Farming
            </button>
            <button
              type="button"
              className={`btn ${mode === 'arbitrage' ? 'btn-accent' : 'btn-outline'}`}
              onClick={() => setMode('arbitrage')}
            >
              Arbitrage
            </button>
          </div>
        </div>

        {/* Pair Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Trading Pair</span>
          </label>
          <select 
            className="select select-bordered select-lg"
            value={selectedPair}
            onChange={(e) => onPairChange(e.target.value)}
          >
            <option value="BTC">BTC/USD</option>
            <option value="ETH">ETH/USD</option>
            <option value="U2U">U2U/USD</option>
            <option value="SOL">SOL/USD</option>
            <option value="AVAX">AVAX/USD</option>
          </select>
        </div>

        {/* Grid Trading Configuration */}
        {mode === 'grid' && (
          <>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Grid Size</span>
              </label>
              <input
                type="number"
                placeholder="Number of grid levels"
                className="input input-bordered input-lg"
                value={gridSize}
                onChange={(e) => setGridSize(e.target.value)}
                min="2"
                max="50"
                required
              />
              <div className="label">
                <span className="label-text-alt">Recommended: 5-20 levels</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Grid Spacing (USD)</span>
              </label>
              <input
                type="number"
                placeholder="Price difference between levels"
                className="input input-bordered input-lg"
                value={gridSpacing}
                onChange={(e) => setGridSpacing(e.target.value)}
                min="1"
                required
              />
              <div className="label">
                <span className="label-text-alt">Recommended: 0.1-1% of current price</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Total Size (USD)</span>
              </label>
              <input
                type="number"
                placeholder="Total amount to allocate"
                className="input input-bordered input-lg"
                value={totalSize}
                onChange={(e) => setTotalSize(e.target.value)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Leverage</span>
              </label>
              <select 
                className="select select-bordered select-lg"
                value={leverage}
                onChange={(e) => setLeverage(e.target.value)}
              >
                <option value="1">1x</option>
                <option value="2">2x</option>
                <option value="3">3x</option>
                <option value="5">5x</option>
                <option value="10">10x</option>
              </select>
            </div>
          </>
        )}

        {/* Yield Farming Configuration */}
        {mode === 'yield' && (
          <>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Yield Token</span>
              </label>
              <select 
                className="select select-bordered select-lg"
                value={yieldToken}
                onChange={(e) => setYieldToken(e.target.value)}
              >
                <option value="ETH">ETH (5.2% APY)</option>
                <option value="USDC">USDC (8.5% APY)</option>
                <option value="USDT">USDT (7.8% APY)</option>
                <option value="U2U">U2U (12.3% APY)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Amount to Stake</span>
              </label>
              <input
                type="number"
                placeholder="Amount to stake for yield"
                className="input input-bordered input-lg"
                value={yieldAmount}
                onChange={(e) => setYieldAmount(e.target.value)}
                required
              />
            </div>

            <div className="bg-base-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Yield Projections</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Daily Yield:</span>
                  <span>${yieldAmount ? (parseFloat(yieldAmount) * 0.05 / 365).toFixed(2) : '0'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Yield:</span>
                  <span>${yieldAmount ? (parseFloat(yieldAmount) * 0.05 / 12).toFixed(2) : '0'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Annual Yield:</span>
                  <span>${yieldAmount ? (parseFloat(yieldAmount) * 0.05).toFixed(2) : '0'}</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Arbitrage Configuration */}
        {mode === 'arbitrage' && (
          <>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Arbitrage Type</span>
              </label>
              <select className="select select-bordered select-lg">
                <option value="cross-exchange">Cross-Exchange</option>
                <option value="funding-rate">Funding Rate</option>
                <option value="basis">Basis Trading</option>
                <option value="triangular">Triangular</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Capital Allocation</span>
              </label>
              <input
                type="number"
                placeholder="Amount to allocate for arbitrage"
                className="input input-bordered input-lg"
                value={totalSize}
                onChange={(e) => setTotalSize(e.target.value)}
                required
              />
            </div>

            <div className="bg-base-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Arbitrage Opportunities</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span>BTC/USD Price Difference:</span>
                  <span className="text-success">+$150 (0.3%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>ETH/USD Price Difference:</span>
                  <span className="text-success">+$25 (0.2%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Funding Rate Arbitrage:</span>
                  <span className="text-success">+0.05% (8h)</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Strategy Summary */}
        <div className="bg-base-200 rounded-lg p-4">
          <h3 className="font-semibold mb-2">Strategy Summary</h3>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Mode:</span>
              <span className="capitalize">{mode}</span>
            </div>
            {mode === 'grid' && (
              <>
                <div className="flex justify-between">
                  <span>Grid Levels:</span>
                  <span>{gridSize}</span>
                </div>
                <div className="flex justify-between">
                  <span>Grid Spacing:</span>
                  <span>${gridSpacing}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Size:</span>
                  <span>${totalSize || '0'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Order Size:</span>
                  <span>${totalSize && gridSize ? (parseFloat(totalSize) / parseInt(gridSize)).toFixed(2) : '0'}</span>
                </div>
              </>
            )}
            {mode === 'yield' && (
              <>
                <div className="flex justify-between">
                  <span>Token:</span>
                  <span>{yieldToken}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span>${yieldAmount || '0'}</span>
                </div>
              </>
            )}
            {mode === 'arbitrage' && (
              <>
                <div className="flex justify-between">
                  <span>Capital:</span>
                  <span>${totalSize || '0'}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-control mt-6">
          <button
            type="submit"
            className={`btn btn-accent btn-lg w-full ${!isConnected ? 'btn-disabled' : ''} ${isLoading ? 'loading' : ''}`}
            disabled={!isConnected || isLoading}
            onClick={handleSubmit}
          >
            {isLoading ? (
              'Starting Strategy...'
            ) : isConnected ? (
              `🚀 Start ${mode.charAt(0).toUpperCase() + mode.slice(1)} Strategy`
            ) : (
              'Connect Wallet to Trade'
            )}
          </button>
        </div>

        {/* Features */}
        <div className="mt-6 p-4 bg-accent/10 rounded-lg">
          <h3 className="font-semibold text-accent mb-2">Advanced Mode Features</h3>
          <ul className="text-sm space-y-1">
            <li>✅ Grid Trading - Automated buy/sell orders</li>
            <li>✅ Yield Farming - Earn while trading</li>
            <li>✅ Arbitrage - Cross-exchange opportunities</li>
            <li>✅ Risk Management - Stop-loss automation</li>
            <li>✅ Portfolio Optimization - Multi-asset strategies</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
