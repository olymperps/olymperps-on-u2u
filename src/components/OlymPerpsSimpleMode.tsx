'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

interface OlymPerpsSimpleModeProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function OlymPerpsSimpleMode({ selectedPair, onPairChange }: OlymPerpsSimpleModeProps) {
  const { isConnected } = useAccount()
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [size, setSize] = useState('')
  const [leverage, setLeverage] = useState('100')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    setIsLoading(true)
    try {
      // TODO: Implement simple trade
      console.log('Simple trade submitted:', {
        pair: selectedPair,
        side,
        size,
        leverage,
      })
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('Trade executed successfully!')
    } catch (error) {
      console.error('Trade failed:', error)
      alert('Trade failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl">
          <span className="badge badge-primary">Simple Mode</span>
          OlymPerps 1-Click Trading
        </h2>
        <p className="text-base-content/70 mb-4">
          MEV-free, high-speed trading with up to 1000x leverage
        </p>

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

        {/* Current Price */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Current Price</span>
          </label>
          <div className="bg-base-200 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-primary">$50,000.00</div>
            <div className="text-sm text-success">+2.5% (24h)</div>
          </div>
        </div>

        {/* Side Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Position Side</span>
          </label>
          <div className="join w-full">
            <button
              type="button"
              className={`btn join-item flex-1 btn-lg ${side === 'long' ? 'btn-success' : 'btn-outline'}`}
              onClick={() => setSide('long')}
            >
              <span className="text-lg">📈</span>
              Long
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 btn-lg ${side === 'short' ? 'btn-error' : 'btn-outline'}`}
              onClick={() => setSide('short')}
            >
              <span className="text-lg">📉</span>
              Short
            </button>
          </div>
        </div>

        {/* Size Input */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Size (USD)</span>
          </label>
          <input
            type="number"
            placeholder="Enter size"
            className="input input-bordered input-lg"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            required
          />
          <div className="label">
            <span className="label-text-alt">Min: $10 | Max: $1,000,000</span>
          </div>
        </div>

        {/* Leverage */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Leverage</span>
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="1"
              max="1000"
              value={leverage}
              onChange={(e) => setLeverage(e.target.value)}
              className="range range-primary flex-1"
            />
            <div className="badge badge-primary badge-lg">{leverage}x</div>
          </div>
          <div className="flex justify-between text-xs text-base-content/60 mt-2">
            <span>1x</span>
            <span>100x</span>
            <span>500x</span>
            <span>1000x</span>
          </div>
        </div>

        {/* Trade Summary */}
        <div className="bg-base-200 rounded-lg p-4">
          <h3 className="font-semibold mb-2">Trade Summary</h3>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Position Size:</span>
              <span>${size || '0'}</span>
            </div>
            <div className="flex justify-between">
              <span>Leverage:</span>
              <span>{leverage}x</span>
            </div>
            <div className="flex justify-between">
              <span>Required Margin:</span>
              <span>${size && leverage ? (parseFloat(size) / parseInt(leverage)).toFixed(2) : '0'}</span>
            </div>
            <div className="flex justify-between">
              <span>Fee (0.1%):</span>
              <span>${size ? (parseFloat(size) * 0.001).toFixed(2) : '0'}</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-control mt-6">
          <button
            type="submit"
            className={`btn btn-primary btn-lg w-full ${!isConnected ? 'btn-disabled' : ''} ${isLoading ? 'loading' : ''}`}
            disabled={!isConnected || isLoading}
            onClick={handleSubmit}
          >
            {isLoading ? (
              'Executing Trade...'
            ) : isConnected ? (
              `🚀 Open ${side} Position`
            ) : (
              'Connect Wallet to Trade'
            )}
          </button>
        </div>

        {/* Features */}
        <div className="mt-6 p-4 bg-primary/10 rounded-lg">
          <h3 className="font-semibold text-primary mb-2">Simple Mode Features</h3>
          <ul className="text-sm space-y-1">
            <li>✅ MEV Protection - No front-running</li>
            <li>✅ Instant Execution - Sub-second fills</li>
            <li>✅ High Leverage - Up to 1000x</li>
            <li>✅ Low Fees - 0.1% trading fee</li>
            <li>✅ No Slippage - Fixed price execution</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
