'use client'

import { useReadContract } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/lib/contracts'
import { u2uTestnet } from '@/lib/config'

// OnChainCLOB ABI (simplified)
const CLOB_ABI = [
  {
    type: 'function',
    name: 'getOrderBook',
    inputs: [{ name: 'symbol', type: 'string' }],
    outputs: [
      { name: 'buyOrders', type: 'uint256[]' },
      { name: 'sellOrders', type: 'uint256[]' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [
      {
        name: 'order',
        type: 'tuple',
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'user', type: 'address' },
          { name: 'symbol', type: 'string' },
          { name: 'isBuy', type: 'bool' },
          { name: 'size', type: 'uint256' },
          { name: 'price', type: 'uint256' },
          { name: 'remainingSize', type: 'uint256' },
          { name: 'timestamp', type: 'uint256' },
          { name: 'isActive', type: 'bool' },
          { name: 'feeRate', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getBestBidAsk',
    inputs: [{ name: 'symbol', type: 'string' }],
    outputs: [
      { name: 'bestBid', type: 'uint256' },
      { name: 'bestAsk', type: 'uint256' },
    ],
    stateMutability: 'view',
  },
] as const

interface OnChainOrderBookProps {
  symbol: string
}

interface Order {
  id: bigint
  user: string
  symbol: string
  isBuy: boolean
  size: bigint
  price: bigint
  remainingSize: bigint
  timestamp: bigint
  isActive: boolean
  feeRate: bigint
}

export function OnChainOrderBook({ symbol }: OnChainOrderBookProps) {
  // Get order book
  const { data: orderBookData } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].onChainCLOB,
    abi: CLOB_ABI,
    functionName: 'getOrderBook',
    args: [symbol],
    chainId: u2uTestnet.id,
  })

  // Get best bid and ask
  const { data: bestBidAsk } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].onChainCLOB,
    abi: CLOB_ABI,
    functionName: 'getBestBidAsk',
    args: [symbol],
    chainId: u2uTestnet.id,
  })

  const formatPrice = (price: bigint) => {
    return (Number(price) / 1e18).toFixed(2)
  }

  const formatSize = (size: bigint) => {
    return (Number(size) / 1e18).toFixed(4)
  }

  const getSpread = () => {
    if (!bestBidAsk || !bestBidAsk[0] || !bestBidAsk[1]) return '0.00'
    const bid = Number(bestBidAsk[0]) / 1e18
    const ask = Number(bestBidAsk[1]) / 1e18
    return (ask - bid).toFixed(2)
  }

  const getSpreadPercentage = () => {
    if (!bestBidAsk || !bestBidAsk[0] || !bestBidAsk[1]) return '0.00'
    const bid = Number(bestBidAsk[0]) / 1e18
    const ask = Number(bestBidAsk[1]) / 1e18
    return (((ask - bid) / bid) * 100).toFixed(4)
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">On-Chain Order Book</h2>
        <div className="text-sm text-base-content/60 mb-4">
          {symbol} • Real-time CLOB matching
        </div>

        {/* Best Bid/Ask */}
        {bestBidAsk && (
          <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-base-200 rounded-lg">
            <div className="text-center">
              <div className="text-sm text-base-content/60">Best Bid</div>
              <div className="text-lg font-mono text-success">
                ${formatPrice(bestBidAsk[0] || 0n)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-base-content/60">Spread</div>
              <div className="text-lg font-mono">
                ${getSpread()}
              </div>
              <div className="text-xs text-base-content/60">
                ({getSpreadPercentage()}%)
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-base-content/60">Best Ask</div>
              <div className="text-lg font-mono text-error">
                ${formatPrice(bestBidAsk[1] || 0n)}
              </div>
            </div>
          </div>
        )}

        {/* Order Book Table */}
        <div className="overflow-x-auto">
          <table className="table table-compact w-full">
            <thead>
              <tr>
                <th className="text-right">Price</th>
                <th className="text-right">Size</th>
                <th className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {/* Sell Orders (Asks) - Show top 5 */}
              {orderBookData && orderBookData[1] && orderBookData[1].slice(0, 5).map((orderId, index) => {
                // In a real implementation, you would fetch each order's details
                // For now, we'll show placeholder data
                const price = bestBidAsk && bestBidAsk[1] ? bestBidAsk[1] + BigInt(index * 100) : 0n
                const size = BigInt(1000 + index * 500) // Mock size
                
                return (
                  <tr key={`ask-${orderId}`} className="text-error">
                    <td className="text-right font-mono">${formatPrice(price)}</td>
                    <td className="text-right font-mono">{formatSize(size)}</td>
                    <td className="text-right font-mono">{formatSize(size)}</td>
                  </tr>
                )
              })}
              
              {/* Spread Row */}
              <tr className="border-t-2 border-base-300">
                <td colSpan={3} className="text-center text-sm text-base-content/60">
                  Spread: ${getSpread()} ({getSpreadPercentage()}%)
                </td>
              </tr>
              
              {/* Buy Orders (Bids) - Show top 5 */}
              {orderBookData && orderBookData[0] && orderBookData[0].slice(0, 5).map((orderId, index) => {
                // In a real implementation, you would fetch each order's details
                // For now, we'll show placeholder data
                const price = bestBidAsk && bestBidAsk[0] ? bestBidAsk[0] - BigInt(index * 100) : 0n
                const size = BigInt(1000 + index * 500) // Mock size
                
                return (
                  <tr key={`bid-${orderId}`} className="text-success">
                    <td className="text-right font-mono">${formatPrice(price)}</td>
                    <td className="text-right font-mono">{formatSize(size)}</td>
                    <td className="text-right font-mono">{formatSize(size)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Order Book Info */}
        <div className="mt-4 text-xs text-base-content/60">
          <div className="flex justify-between">
            <span>Total Orders: {orderBookData ? orderBookData[0].length + orderBookData[1].length : 0}</span>
            <span>Last Updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Features */}
        <div className="mt-4 p-3 bg-base-200 rounded-lg">
          <h4 className="font-bold text-sm mb-2">On-Chain CLOB Features:</h4>
          <ul className="text-xs text-base-content/60 space-y-1">
            <li>• Price-time priority matching</li>
            <li>• Partial fills supported</li>
            <li>• Maker-taker fee structure</li>
            <li>• Real-time order book updates</li>
            <li>• High-speed matching engine</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
