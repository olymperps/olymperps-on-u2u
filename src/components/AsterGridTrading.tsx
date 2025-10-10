'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

interface AsterGridTradingProps {
  selectedPair: string
  onPairChange: (pair: string) => void
}

export function AsterGridTrading({ selectedPair, onPairChange }: AsterGridTradingProps) {
  const { isConnected } = useAccount()
  const [gridConfig, setGridConfig] = useState({
    basePrice: '',
    gridSpacing: '',
    gridLevels: '10',
    sizePerLevel: '',
    totalSize: ''
  })
  const [activeGrids, setActiveGrids] = useState([
    { id: '1', symbol: 'BTC', levels: 10, spacing: 100, status: 'Active', pnl: '+250' },
    { id: '2', symbol: 'ETH', levels: 5, spacing: 50, status: 'Active', pnl: '+120' }
  ])

  const handleStartGrid = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement grid trading start
    console.log('Start grid trading:', {
      pair: selectedPair,
      ...gridConfig
    })
  }

  const handleStopGrid = (gridId: string) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement grid trading stop
    console.log('Stop grid trading:', gridId)
    setActiveGrids(activeGrids.filter(grid => grid.id !== gridId))
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Grid Trading</h2>
        <p className="text-sm text-base-content/60">Automated grid trading with customizable parameters</p>
        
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

        {/* Grid Configuration */}
        <form onSubmit={handleStartGrid} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Base Price (USD)</span>
            </label>
            <input
              type="number"
              placeholder="Enter base price"
              className="input input-bordered"
              value={gridConfig.basePrice}
              onChange={(e) => setGridConfig({...gridConfig, basePrice: e.target.value})}
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Grid Spacing (USD)</span>
            </label>
            <input
              type="number"
              placeholder="Enter grid spacing"
              className="input input-bordered"
              value={gridConfig.gridSpacing}
              onChange={(e) => setGridConfig({...gridConfig, gridSpacing: e.target.value})}
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Grid Levels</span>
            </label>
            <select 
              className="select select-bordered"
              value={gridConfig.gridLevels}
              onChange={(e) => setGridConfig({...gridConfig, gridLevels: e.target.value})}
            >
              <option value="5">5 Levels</option>
              <option value="10">10 Levels</option>
              <option value="15">15 Levels</option>
              <option value="20">20 Levels</option>
              <option value="25">25 Levels</option>
              <option value="50">50 Levels</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Size Per Level (USD)</span>
            </label>
            <input
              type="number"
              placeholder="Enter size per level"
              className="input input-bordered"
              value={gridConfig.sizePerLevel}
              onChange={(e) => setGridConfig({...gridConfig, sizePerLevel: e.target.value})}
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Total Size (USD)</span>
            </label>
            <input
              type="number"
              placeholder="Enter total size"
              className="input input-bordered"
              value={gridConfig.totalSize}
              onChange={(e) => setGridConfig({...gridConfig, totalSize: e.target.value})}
              required
            />
          </div>

          <button
            type="submit"
            className={`btn btn-primary w-full ${!isConnected ? 'btn-disabled' : ''}`}
            disabled={!isConnected}
          >
            {isConnected ? 'Start Grid Trading' : 'Connect Wallet to Trade'}
          </button>
        </form>

        {/* Active Grids */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm">Active Grids</h3>
          
          {activeGrids.map((grid) => (
            <div key={grid.id} className="card bg-base-200 shadow-sm">
              <div className="card-body p-3">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{grid.symbol}</span>
                    <span className="badge badge-success badge-sm">{grid.status}</span>
                  </div>
                  <span className="text-xs">{grid.levels} levels</span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Spacing:</span>
                      <span>${grid.spacing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>PnL:</span>
                      <span className="text-success font-bold">{grid.pnl}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Orders:</span>
                      <span>{grid.levels * 2}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="text-success">Active</span>
                    </div>
                  </div>
                </div>
                
                <button
                  className="btn btn-error btn-xs w-full mt-2"
                  onClick={() => handleStopGrid(grid.id)}
                  disabled={!isConnected}
                >
                  Stop Grid
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Grid Strategy Info */}
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span className="text-xs">Grid trading requires careful parameter configuration</span>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Automated grid trading</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Customizable parameters</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Multiple grid levels</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Real-time monitoring</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>PnL tracking</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Stop/start controls</span>
          </div>
        </div>
      </div>
    </div>
  )
}
