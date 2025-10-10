'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, X } from 'lucide-react'

interface Position {
  id: string
  pair: string
  side: 'long' | 'short'
  size: string
  entryPrice: string
  currentPrice: string
  pnl: string
  pnlPercent: string
  leverage: string
  margin: string
}

// Mock data for development
const mockPositions: Position[] = [
  {
    id: '1',
    pair: 'BTC/USD',
    side: 'long',
    size: '1000',
    entryPrice: '45000',
    currentPrice: '46000',
    pnl: '22.22',
    pnlPercent: '2.22',
    leverage: '10x',
    margin: '100',
  },
  {
    id: '2',
    pair: 'ETH/USD',
    side: 'short',
    size: '500',
    entryPrice: '3000',
    currentPrice: '2950',
    pnl: '8.33',
    pnlPercent: '1.67',
    leverage: '5x',
    margin: '100',
  },
]

export function PositionsTable() {
  const [positions] = useState<Position[]>(mockPositions)

  const handleClosePosition = (positionId: string) => {
    // TODO: Implement close position functionality
    console.log('Closing position:', positionId)
  }

  if (positions.length === 0) {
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
              {positions.map((position) => (
                <tr key={position.id}>
                  <td>
                    <div className="font-mono font-bold">{position.pair}</div>
                  </td>
                  <td>
                    <div className={`flex items-center gap-1 ${
                      position.side === 'long' ? 'text-success' : 'text-error'
                    }`}>
                      {position.side === 'long' ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span className="font-semibold uppercase">{position.side}</span>
                    </div>
                  </td>
                  <td>
                    <div className="font-mono">${position.size}</div>
                  </td>
                  <td>
                    <div className="font-mono">${parseFloat(position.entryPrice).toLocaleString()}</div>
                  </td>
                  <td>
                    <div className="font-mono">${parseFloat(position.currentPrice).toLocaleString()}</div>
                  </td>
                  <td>
                    <div className={`font-mono ${
                      parseFloat(position.pnl) >= 0 ? 'text-success' : 'text-error'
                    }`}>
                      ${position.pnl} ({position.pnlPercent}%)
                    </div>
                  </td>
                  <td>
                    <div className="badge badge-outline">{position.leverage}</div>
                  </td>
                  <td>
                    <div className="font-mono">${position.margin}</div>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-error btn-outline"
                      onClick={() => handleClosePosition(position.id)}
                    >
                      <X className="w-4 h-4" />
                      Close
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
