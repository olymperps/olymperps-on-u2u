'use client'

import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { usePerpsDex } from '@/hooks/usePerpsDex'
import { PriceDisplay } from './PriceDisplay'
import { TRADING_PAIRS } from '@/lib/config'
import { parseEther } from 'viem'

interface SmartTradingPanelProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function SmartTradingPanel({ selectedPair, onPairChange }: SmartTradingPanelProps) {
  const { isConnected } = useAccount()
  const {
    usdcBalance,
    usdcAllowance,
    openPosition,
    approveUSDC,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  } = usePerpsDex()

  const [orderType, setOrderType] = useState<'market' | 'limit'>('market')
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [size, setSize] = useState('')
  const [leverage, setLeverage] = useState('10')
  const [limitPrice, setLimitPrice] = useState('')
  const [needsApproval, setNeedsApproval] = useState(false)

  // const selectedPairData = TRADING_PAIRS.find(pair => pair.symbol === selectedPair)

  // Check if approval is needed
  useEffect(() => {
    if (size && usdcAllowance) {
      const sizeInWei = parseEther(size)
      const allowanceInWei = parseEther(usdcAllowance)
      setNeedsApproval(sizeInWei > allowanceInWei)
    }
  }, [size, usdcAllowance])

  const handleApprove = async () => {
    if (!size) return
    
    try {
      await approveUSDC(size)
    } catch (err) {
      console.error('Approval failed:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    if (!size || !leverage) {
      alert('Please fill in all required fields')
      return
    }

    if (needsApproval) {
      alert('Please approve USDC spending first')
      return
    }

    try {
      const sideValue = side === 'long' ? 0 : 1
      await openPosition(selectedPair, sideValue, size, leverage)
    } catch (err) {
      console.error('Order submission failed:', err)
    }
  }

  const getButtonText = () => {
    if (!isConnected) return 'Connect Wallet to Trade'
    if (needsApproval) return 'Approve USDC'
    if (isPending) return 'Submitting Order...'
    if (isConfirming) return 'Confirming...'
    if (isConfirmed) return 'Order Confirmed!'
    return `Open ${side} Position`
  }

  const isButtonDisabled = () => {
    return !isConnected || isPending || isConfirming || (needsApproval && !isPending)
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Trade Perpetuals</h2>
        
        {/* User Balance */}
        {isConnected && (
          <div className="alert alert-info">
            <div className="flex justify-between w-full">
              <span>USDC Balance:</span>
              <span className="font-mono font-bold">{parseFloat(usdcBalance).toFixed(2)} USDC</span>
            </div>
          </div>
        )}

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

          {/* Limit Price (only for limit orders) */}
          {orderType === 'limit' && (
            <div className="form-control">
              <label className="label">
                <span className="label-text">Limit Price (USD)</span>
              </label>
              <input
                type="number"
                placeholder="Enter limit price"
                className="input input-bordered"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                required={orderType === 'limit'}
              />
            </div>
          )}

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
              min="1"
              step="0.01"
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

          {/* Approval Notice */}
          {needsApproval && (
            <div className="alert alert-warning">
              <div>
                <div className="font-semibold">Approval Required</div>
                <div className="text-sm">You need to approve USDC spending before trading</div>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="alert alert-error">
              <div>
                <div className="font-semibold">Transaction Failed</div>
                <div className="text-sm">{error.message}</div>
              </div>
            </div>
          )}

          {/* Success Display */}
          {isConfirmed && (
            <div className="alert alert-success">
              <div>
                <div className="font-semibold">Order Confirmed!</div>
                <div className="text-sm">Your position has been opened successfully</div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="form-control mt-6">
            {needsApproval ? (
              <button
                type="button"
                className="btn btn-warning w-full"
                onClick={handleApprove}
                disabled={isPending}
              >
                {isPending ? 'Approving...' : 'Approve USDC'}
              </button>
            ) : (
              <button
                type="submit"
                className={`btn btn-primary w-full ${isButtonDisabled() ? 'btn-disabled' : ''}`}
                disabled={isButtonDisabled()}
              >
                {getButtonText()}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
