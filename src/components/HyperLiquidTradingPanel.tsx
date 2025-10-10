'use client'

import { useState } from 'react'
import { useAccount, useReadContract, useWriteContract } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/lib/contracts'
import { u2uTestnet } from '@/lib/config'
import { Address, parseEther, formatEther } from 'viem'

// HyperLiquid-style ABI (simplified)
const HYPERLIQUID_ABI = [
  {
    type: 'function',
    name: 'openPosition',
    inputs: [
      { name: 'symbol', type: 'string' },
      { name: 'isLong', type: 'bool' },
      { name: 'size', type: 'uint256' },
      { name: 'leverage', type: 'uint256' },
    ],
    outputs: [{ name: 'positionId', type: 'uint256' }],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    name: 'getCurrentPrice',
    inputs: [{ name: 'symbol', type: 'string' }],
    outputs: [{ name: 'price', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getUserPositions',
    inputs: [{ name: 'user', type: 'address' }],
    outputs: [{ name: 'positionIds', type: 'uint256[]' }],
    stateMutability: 'view',
  },
] as const

const MOVING_AVERAGE_ORACLE_ABI = [
  {
    type: 'function',
    name: 'getCurrentPrice',
    inputs: [{ name: 'asset', type: 'string' }],
    outputs: [{ name: 'price', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getMovingAverage',
    inputs: [{ name: 'asset', type: 'string' }],
    outputs: [{ name: 'average', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getFundingRate',
    inputs: [{ name: 'asset', type: 'string' }],
    outputs: [{ name: 'rate', type: 'int256' }],
    stateMutability: 'view',
  },
] as const

interface HyperLiquidTradingPanelProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function HyperLiquidTradingPanel({ selectedPair, onPairChange }: HyperLiquidTradingPanelProps) {
  const { address, isConnected } = useAccount()
  const { writeContract } = useWriteContract()
  
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market')
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [size, setSize] = useState('')
  const [leverage, setLeverage] = useState('10')
  const [limitPrice, setLimitPrice] = useState('')

  // Get current price from moving average oracle
  const { data: currentPrice } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].movingAverageOracle,
    abi: MOVING_AVERAGE_ORACLE_ABI,
    functionName: 'getCurrentPrice',
    args: [selectedPair.split('-')[0]], // Extract base asset (BTC, ETH, U2U)
    chainId: u2uTestnet.id,
  })

  // Get moving average price
  const { data: movingAverage } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].movingAverageOracle,
    abi: MOVING_AVERAGE_ORACLE_ABI,
    functionName: 'getMovingAverage',
    args: [selectedPair.split('-')[0]],
    chainId: u2uTestnet.id,
  })

  // Get funding rate
  const { data: fundingRate } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].movingAverageOracle,
    abi: MOVING_AVERAGE_ORACLE_ABI,
    functionName: 'getFundingRate',
    args: [selectedPair.split('-')[0]],
    chainId: u2uTestnet.id,
  })

  // Get user positions
  const { data: userPositions } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].hyperLiquidStylePerps,
    abi: HYPERLIQUID_ABI,
    functionName: 'getUserPositions',
    args: address ? [address] : undefined,
    chainId: u2uTestnet.id,
    query: {
      enabled: !!address,
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected || !address) {
      alert('Please connect your wallet first')
      return
    }

    if (!size || !leverage) {
      alert('Please fill in all required fields')
      return
    }

    try {
      const sizeWei = parseEther(size)
      const leverageNum = parseInt(leverage)
      
      // Calculate required margin
      const price = currentPrice || parseEther('50000') // Fallback price
      const requiredMargin = (sizeWei * price) / parseEther(leverage.toString())

      await writeContract({
        address: CONTRACT_ADDRESSES[u2uTestnet.id].hyperLiquidStylePerps,
        abi: HYPERLIQUID_ABI,
        functionName: 'openPosition',
        args: [selectedPair, side === 'long', sizeWei, BigInt(leverageNum)],
        value: requiredMargin,
      })

      console.log('Position opened successfully')
    } catch (error) {
      console.error('Error opening position:', error)
      alert('Failed to open position')
    }
  }

  const formatPrice = (price: bigint | undefined) => {
    if (!price) return '0'
    return formatEther(price)
  }

  const formatFundingRate = (rate: bigint | undefined) => {
    if (!rate) return '0.00%'
    const rateNum = Number(rate) / 100 // Convert from basis points
    return `${rateNum >= 0 ? '+' : ''}${rateNum.toFixed(4)}%`
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">HyperLiquid-Style Trading</h2>
        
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
            <option value="BTC-USD">BTC-USD</option>
            <option value="ETH-USD">ETH-USD</option>
            <option value="U2U-USD">U2U-USD</option>
          </select>
        </div>

        {/* Price Information */}
        <div className="grid grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Current Price</span>
            </label>
            <div className="text-lg font-mono">
              ${formatPrice(currentPrice)}
            </div>
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Moving Average</span>
            </label>
            <div className="text-lg font-mono">
              ${formatPrice(movingAverage)}
            </div>
          </div>
        </div>

        {/* Funding Rate */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Funding Rate (8h)</span>
          </label>
          <div className={`text-lg font-mono ${fundingRate && fundingRate > 0n ? 'text-success' : 'text-error'}`}>
            {formatFundingRate(fundingRate)}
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

          {/* Limit Price (only for limit orders) */}
          {orderType === 'limit' && (
            <div className="form-control">
              <label className="label">
                <span className="label-text">Limit Price</span>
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

          {/* Risk Warning */}
          <div className="alert alert-warning">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <h3 className="font-bold">High Risk Warning</h3>
              <div className="text-xs">Perpetual futures trading involves significant risk. You may lose more than your initial margin.</div>
            </div>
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

        {/* User Positions */}
        {userPositions && userPositions.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-bold mb-2">Your Positions</h3>
            <div className="text-sm text-base-content/60">
              {userPositions.length} position(s) found
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
