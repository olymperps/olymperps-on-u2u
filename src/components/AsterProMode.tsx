'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

interface AsterProModeProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function AsterProMode({ selectedPair, onPairChange }: AsterProModeProps) {
  const { isConnected } = useAccount()
  const [orderType, setOrderType] = useState<'market' | 'limit' | 'hidden' | 'stop'>('limit')
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [size, setSize] = useState('')
  const [price, setPrice] = useState('')
  const [stopPrice, setStopPrice] = useState('')
  const [leverage, setLeverage] = useState('10')
  const [isHidden, setIsHidden] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement Pro Mode order placement
    console.log('Pro Mode Order:', {
      pair: selectedPair,
      orderType,
      side,
      size,
      price,
      stopPrice,
      leverage,
      isHidden,
    })
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Pro Mode Trading</h2>
        <p className="text-sm text-base-content/60">Advanced order book with hidden orders and professional tools</p>
        
        {/* Pair Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Trading Pair</span>
          </label>
          <select 
            className="select select-bordered"
            value={selectedPair}
            onChange={(e) => onPairChange(e.target.value)}
          >
            <option value="BTC">BTC/USD</option>
            <option value="ETH">ETH/USD</option>
            <option value="U2U">U2U/USD</option>
          </select>
        </div>

        {/* Order Type */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Order Type</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={`btn btn-sm ${orderType === 'market' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('market')}
            >
              Market
            </button>
            <button
              type="button"
              className={`btn btn-sm ${orderType === 'limit' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('limit')}
            >
              Limit
            </button>
            <button
              type="button"
              className={`btn btn-sm ${orderType === 'hidden' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('hidden')}
            >
              Hidden
            </button>
            <button
              type="button"
              className={`btn btn-sm ${orderType === 'stop' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOrderType('stop')}
            >
              Stop
            </button>
          </div>
        </div>

        {/* Side Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Order Side</span>
          </label>
          <div className="join w-full">
            <button
              type="button"
              className={`btn join-item flex-1 ${side === 'buy' ? 'btn-success' : 'btn-outline'}`}
              onClick={() => setSide('buy')}
            >
              Buy
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 ${side === 'sell' ? 'btn-error' : 'btn-outline'}`}
              onClick={() => setSide('sell')}
            >
              Sell
            </button>
          </div>
        </div>

        {/* Size Input */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Size (USD)</span>
          </label>
          <input
            type="number"
            placeholder="Enter size"
            className="input input-bordered"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            required
          />
        </div>

        {/* Price Input */}
        {orderType !== 'market' && (
          <div className="form-control">
            <label className="label">
              <span className="label-text">Price (USD)</span>
            </label>
            <input
              type="number"
              placeholder="Enter price"
              className="input input-bordered"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
        )}

        {/* Stop Price Input */}
        {orderType === 'stop' && (
          <div className="form-control">
            <label className="label">
              <span className="label-text">Stop Price (USD)</span>
            </label>
            <input
              type="number"
              placeholder="Enter stop price"
              className="input input-bordered"
              value={stopPrice}
              onChange={(e) => setStopPrice(e.target.value)}
              required
            />
          </div>
        )}

        {/* Leverage */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Leverage</span>
          </label>
          <select 
            className="select select-bordered"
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
            <option value="200">200x</option>
            <option value="500">500x</option>
            <option value="1000">1000x</option>
          </select>
        </div>

        {/* Hidden Order Checkbox */}
        <div className="form-control">
          <label className="label cursor-pointer">
            <span className="label-text">Hidden Order</span>
            <input 
              type="checkbox" 
              className="checkbox checkbox-primary" 
              checked={isHidden}
              onChange={(e) => setIsHidden(e.target.checked)}
            />
          </label>
        </div>

        {/* Order Book Info */}
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span className="text-xs">Pro Mode: Advanced order book with hidden orders</span>
        </div>

        {/* Submit Button */}
        <div className="form-control mt-6">
          <button
            type="submit"
            className={`btn btn-primary w-full ${!isConnected ? 'btn-disabled' : ''}`}
            disabled={!isConnected}
            onClick={handleSubmit}
          >
            {isConnected ? `Place ${orderType} Order` : 'Connect Wallet to Trade'}
          </button>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Order book trading</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Hidden orders</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Stop orders</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Advanced tools</span>
          </div>
        </div>
      </div>
    </div>
  )
}
