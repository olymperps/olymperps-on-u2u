'use client'

import { useAccount } from 'wagmi'
import { usePerpsDex, usePositionData } from '@/hooks/usePerpsDex'
import { TrendingUp, TrendingDown, X } from 'lucide-react'
import { formatEther } from 'viem'

export function SmartPositionsTable() {
  const { address } = useAccount()
  const { userPositions, closePosition, isPending } = usePerpsDex()

  const handleClosePosition = async (positionId: bigint) => {
    try {
      await closePosition(positionId)
    } catch (err) {
      console.error('Error closing position:', err)
    }
  }

  if (!address) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Open Positions</h2>
          <div className="text-center py-8">
            <p className="text-base-content/60">Connect your wallet to view positions</p>
          </div>
        </div>
      </div>
    )
  }

  if (userPositions.length === 0) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Open Positions</h2>
          <div className="text-center py-8">
            <p className="text-base-content/60">No open positions</p>
            <p className="text-sm text-base-content/40">Start trading to see your positions here</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Open Positions</h2>
        
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Pair</th>
                <th>Side</th>
                <th>Size</th>
                <th>Entry Price</th>
                <th>Current Price</th>
                <th>PnL</th>
                <th>Leverage</th>
                <th>Margin</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {userPositions.map((positionId) => (
                <PositionRow 
                  key={positionId.toString()} 
                  positionId={positionId} 
                  onClose={handleClosePosition}
                  isClosing={isPending}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

interface PositionRowProps {
  positionId: bigint
  onClose: (positionId: bigint) => void
  isClosing: boolean
}

function PositionRow({ positionId, onClose, isClosing }: PositionRowProps) {
  const { position, pnl, isLoading } = usePositionData(positionId)

  if (isLoading) {
    return (
      <tr>
        <td colSpan={9} className="text-center">
          <div className="loading loading-spinner loading-sm"></div>
        </td>
      </tr>
    )
  }

  if (!position || !position.isOpen) {
    return null
  }

  const side = position.side === 0 ? 'long' : 'short'
  const size = formatEther(position.size)
  const entryPrice = formatEther(position.entryPrice)
  const margin = formatEther(position.margin)
  const leverage = formatEther(position.leverage)

  return (
    <tr>
      <td>
        <div className="font-mono font-bold">{position.pair}</div>
      </td>
      <td>
        <div className={`flex items-center gap-1 ${
          side === 'long' ? 'text-success' : 'text-error'
        }`}>
          {side === 'long' ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span className="font-semibold uppercase">{side}</span>
        </div>
      </td>
      <td>
        <div className="font-mono">${parseFloat(size).toFixed(2)}</div>
      </td>
      <td>
        <div className="font-mono">${parseFloat(entryPrice).toFixed(2)}</div>
      </td>
      <td>
        <div className="font-mono">Loading...</div>
      </td>
      <td>
        <div className={`font-mono ${
          pnl >= 0 ? 'text-success' : 'text-error'
        }`}>
          ${pnl.toFixed(2)}
        </div>
      </td>
      <td>
        <div className="badge badge-outline">{parseFloat(leverage).toFixed(0)}x</div>
      </td>
      <td>
        <div className="font-mono">${parseFloat(margin).toFixed(2)}</div>
      </td>
      <td>
        <button
          className="btn btn-sm btn-error btn-outline"
          onClick={() => onClose(positionId)}
          disabled={isClosing}
        >
          {isClosing ? (
            <div className="loading loading-spinner loading-xs"></div>
          ) : (
            <>
              <X className="w-4 h-4" />
              Close
            </>
          )}
        </button>
      </td>
    </tr>
  )
}
