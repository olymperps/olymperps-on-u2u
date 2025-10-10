'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { PriceDisplay } from './PriceDisplay'
import { AllTokenBalances } from './TokenBalance'
import { TRADING_PAIRS } from '@/lib/config'

interface TradingPanelProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function TradingPanel({ selectedPair, onPairChange }: TradingPanelProps) {
  const { isConnected } = useAccount()
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market')
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [size, setSize] = useState('')
  const [leverage, setLeverage] = useState('10')

  // const selectedPairData = TRADING_PAIRS.find(pair => pair.symbol === selectedPair)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement order submission
    console.log('Order submitted:', {
      pair: selectedPair,
      type: orderType,
      side,
      size,
      leverage,
    })
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Trade Perpetuals</h2>
        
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
            {TRADING_PAIRS.map(pair => (
              <option key={pair.symbol} value={pair.symbol}>
                {pair.id}
              </option>
            ))}
          </select>
        </div>

        {/* Price Display */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Current Price</span>
          </label>
          <PriceDisplay symbol={selectedPair} showChange={true} />
        </div>

        {/* Wallet Balances */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Wallet Balances</span>
          </label>
          <div className="bg-base-200 rounded-lg p-3">
            <AllTokenBalances />
          </div>
        </div>

        {/* Order Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Order Type */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Order Type</span>
            </label>
            <div className="join w-full">
              <button
                type="button"
                className={`btn join-item flex-1 ${orderType === 'market' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setOrderType('market')}
              >
                Market
              </button>
              <button
                type="button"
                className={`btn join-item flex-1 ${orderType === 'limit' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setOrderType('limit')}
              >
                Limit
              </button>
            </div>
          </div>

          {/* Side Selection */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Position Side</span>
            </label>
            <div className="join w-full">
              <button
                type="button"
                className={`btn join-item flex-1 ${side === 'long' ? 'btn-success' : 'btn-outline'}`}
                onClick={() => setSide('long')}
              >
                Long
              </button>
              <button
                type="button"
                className={`btn join-item flex-1 ${side === 'short' ? 'btn-error' : 'btn-outline'}`}
                onClick={() => setSide('short')}
              >
                Short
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
            </select>
          </div>

          {/* Submit Button */}
          <div className="form-control mt-6">
            <button
              type="submit"
              className={`btn btn-primary w-full ${!isConnected ? 'btn-disabled' : ''}`}
              disabled={!isConnected}
            >
              {isConnected ? `Open ${side} Position` : 'Connect Wallet to Trade'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
