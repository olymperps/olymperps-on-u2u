'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

interface AsterSimpleModeProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function AsterSimpleMode({ selectedPair, onPairChange }: AsterSimpleModeProps) {
  const { isConnected } = useAccount()
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [size, setSize] = useState('')
  const [leverage, setLeverage] = useState('10')
  const [collateralType, setCollateralType] = useState<'eth' | 'usdc' | 'yield'>('eth')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement 1-click trading with MEV protection
    console.log('Simple Mode Order:', {
      pair: selectedPair,
      side,
      size,
      leverage,
      collateralType,
    })
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Simple Mode Trading</h2>
        <p className="text-sm text-base-content/60">1-click, MEV-free, high leverage up to 1000x</p>
        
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
            <option value="100">100x</option>
            <option value="200">200x</option>
            <option value="500">500x</option>
            <option value="1000">1000x</option>
          </select>
        </div>

        {/* Collateral Type */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Collateral Type</span>
          </label>
          <div className="join w-full">
            <button
              type="button"
              className={`btn join-item flex-1 ${collateralType === 'eth' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCollateralType('eth')}
            >
              ETH
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 ${collateralType === 'usdc' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCollateralType('usdc')}
            >
              USDC
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 ${collateralType === 'yield' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCollateralType('yield')}
            >
              Yield
            </button>
          </div>
        </div>

        {/* MEV Protection Info */}
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span className="text-xs">MEV Protection: Enabled</span>
        </div>

        {/* Submit Button */}
        <div className="form-control mt-6">
          <button
            type="submit"
            className={`btn btn-primary w-full ${!isConnected ? 'btn-disabled' : ''}`}
            disabled={!isConnected}
            onClick={handleSubmit}
          >
            {isConnected ? `1-Click ${side} Position` : 'Connect Wallet to Trade'}
          </button>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>1-click execution</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>MEV protection</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Up to 1000x leverage</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Yield-bearing collateral</span>
          </div>
        </div>
      </div>
    </div>
  )
}
