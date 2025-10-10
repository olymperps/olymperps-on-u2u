'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

interface OlymPerpsProModeProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function OlymPerpsProMode({ selectedPair, onPairChange }: OlymPerpsProModeProps) {
  const { isConnected } = useAccount()
  const [orderType, setOrderType] = useState<'market' | 'limit' | 'stop' | 'hidden'>('limit')
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [size, setSize] = useState('')
  const [price, setPrice] = useState('')
  const [leverage, setLeverage] = useState('10')
  const [isHidden, setIsHidden] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    setIsLoading(true)
    try {
      // TODO: Implement pro trade
      console.log('Pro trade submitted:', {
        pair: selectedPair,
        orderType,
        side,
        size,
        price,
        leverage,
        isHidden,
      })
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('Order placed successfully!')
    } catch (error) {
      console.error('Order failed:', error)
      alert('Order failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl">
          <span className="badge badge-secondary">Pro Mode</span>
          Advanced Order Book Trading
        </h2>
        <p className="text-base-content/70 mb-4">
          Professional trading with order book, hidden orders, and advanced features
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

        {/* Current Price & Order Book Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Current Price</span>
            </label>
            <div className="bg-base-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">$50,000.00</div>
              <div className="text-sm text-success">+2.5% (24h)</div>
            </div>
          </div>
          
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Order Book</span>
            </label>
            <div className="bg-base-200 rounded-lg p-4">
              <div className="text-xs space-y-1">
                <div className="flex justify-between text-error">
                  <span>$50,100</span>
                  <span>0.5</span>
                </div>
                <div className="flex justify-between text-error">
                  <span>$50,050</span>
                  <span>1.2</span>
                </div>
                <div className="flex justify-between text-success">
                  <span>$49,950</span>
                  <span>0.8</span>
                </div>
                <div className="flex justify-between text-success">
                  <span>$49,900</span>
                  <span>1.5</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Type */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Order Type</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={`btn ${orderType === 'market' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('market')}
            >
              Market
            </button>
            <button
              type="button"
              className={`btn ${orderType === 'limit' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('limit')}
            >
              Limit
            </button>
            <button
              type="button"
              className={`btn ${orderType === 'stop' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('stop')}
            >
              Stop
            </button>
            <button
              type="button"
              className={`btn ${orderType === 'hidden' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('hidden')}
            >
              Hidden
            </button>
          </div>
        </div>

        {/* Side Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Order Side</span>
          </label>
          <div className="join w-full">
            <button
              type="button"
              className={`btn join-item flex-1 btn-lg ${side === 'buy' ? 'btn-success' : 'btn-outline'}`}
              onClick={() => setSide('buy')}
            >
              <span className="text-lg">📈</span>
              Buy
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 btn-lg ${side === 'sell' ? 'btn-error' : 'btn-outline'}`}
              onClick={() => setSide('sell')}
            >
              <span className="text-lg">📉</span>
              Sell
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

        {/* Price Input (for limit orders) */}
        {orderType === 'limit' && (
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Price (USD)</span>
            </label>
            <input
              type="number"
              placeholder="Enter price"
              className="input input-bordered input-lg"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
        )}

        {/* Leverage */}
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
            <option value="5">5x</option>
            <option value="10">10x</option>
            <option value="20">20x</option>
            <option value="50">50x</option>
            <option value="100">100x</option>
          </select>
        </div>

        {/* Hidden Order Toggle */}
        <div className="form-control">
          <label className="cursor-pointer label">
            <span className="label-text font-semibold">Hidden Order</span>
            <input
              type="checkbox"
              className="toggle toggle-primary"
              checked={isHidden}
              onChange={(e) => setIsHidden(e.target.checked)}
            />
          </label>
          <div className="label">
            <span className="label-text-alt">Order won't appear in order book</span>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-base-200 rounded-lg p-4">
          <h3 className="font-semibold mb-2">Order Summary</h3>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Order Type:</span>
              <span className="capitalize">{orderType}</span>
            </div>
            <div className="flex justify-between">
              <span>Side:</span>
              <span className="capitalize">{side}</span>
            </div>
            <div className="flex justify-between">
              <span>Size:</span>
              <span>${size || '0'}</span>
            </div>
            {orderType === 'limit' && (
              <div className="flex justify-between">
                <span>Price:</span>
                <span>${price || '0'}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Leverage:</span>
              <span>{leverage}x</span>
            </div>
            <div className="flex justify-between">
              <span>Required Margin:</span>
              <span>${size && leverage ? (parseFloat(size) / parseInt(leverage)).toFixed(2) : '0'}</span>
            </div>
            <div className="flex justify-between">
              <span>Fee:</span>
              <span>${size ? (parseFloat(size) * 0.003).toFixed(2) : '0'} (0.3%)</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-control mt-6">
          <button
            type="submit"
            className={`btn btn-secondary btn-lg w-full ${!isConnected ? 'btn-disabled' : ''} ${isLoading ? 'loading' : ''}`}
            disabled={!isConnected || isLoading}
            onClick={handleSubmit}
          >
            {isLoading ? (
              'Placing Order...'
            ) : isConnected ? (
              `📋 Place ${orderType} Order`
            ) : (
              'Connect Wallet to Trade'
            )}
          </button>
        </div>

        {/* Features */}
        <div className="mt-6 p-4 bg-secondary/10 rounded-lg">
          <h3 className="font-semibold text-secondary mb-2">Pro Mode Features</h3>
          <ul className="text-sm space-y-1">
            <li>✅ Order Book Trading - Full control</li>
            <li>✅ Hidden Orders - Avoid market impact</li>
            <li>✅ Stop Orders - Risk management</li>
            <li>✅ Limit Orders - Price control</li>
            <li>✅ Advanced Charts - Technical analysis</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
