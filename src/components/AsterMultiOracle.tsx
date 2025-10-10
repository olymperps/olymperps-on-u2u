'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

export function AsterMultiOracle() {
  const { isConnected } = useAccount()
  const [selectedAsset, setSelectedAsset] = useState<'BTC' | 'ETH' | 'U2U'>('BTC')

  const oracleData = {
    BTC: {
      pyth: { price: 50000, confidence: 95, lastUpdate: '2 min ago' },
      chainlink: { price: 50005, confidence: 98, lastUpdate: '1 min ago' },
      binance: { price: 49995, confidence: 97, lastUpdate: '30 sec ago' },
      aggregated: { price: 50000, confidence: 96, deviation: 0.02 }
    },
    ETH: {
      pyth: { price: 3000, confidence: 94, lastUpdate: '2 min ago' },
      chainlink: { price: 3002, confidence: 97, lastUpdate: '1 min ago' },
      binance: { price: 2998, confidence: 96, lastUpdate: '30 sec ago' },
      aggregated: { price: 3000, confidence: 95, deviation: 0.13 }
    },
    U2U: {
      pyth: { price: 1.0, confidence: 92, lastUpdate: '2 min ago' },
      chainlink: { price: 1.001, confidence: 95, lastUpdate: '1 min ago' },
      binance: { price: 0.999, confidence: 93, lastUpdate: '30 sec ago' },
      aggregated: { price: 1.0, confidence: 93, deviation: 0.20 }
    }
  }

  const currentData = oracleData[selectedAsset]

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Multi-Oracle System</h2>
        <p className="text-sm text-base-content/60">Aggregated price feeds from Pyth, Chainlink, and Binance</p>
        
        {/* Asset Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Asset</span>
          </label>
          <div className="join w-full">
            <button
              type="button"
              className={`btn join-item flex-1 ${selectedAsset === 'BTC' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedAsset('BTC')}
            >
              BTC
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 ${selectedAsset === 'ETH' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedAsset('ETH')}
            >
              ETH
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 ${selectedAsset === 'U2U' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedAsset('U2U')}
            >
              U2U
            </button>
          </div>
        </div>

        {/* Aggregated Price */}
        <div className="card bg-base-200 shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title text-sm">Aggregated Price</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Price:</span>
                <span className="text-success font-bold">${currentData.aggregated.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Confidence:</span>
                <span className="text-success font-bold">{currentData.aggregated.confidence}%</span>
              </div>
              <div className="flex justify-between">
                <span>Deviation:</span>
                <span className="text-warning font-bold">{currentData.aggregated.deviation}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Oracle Sources */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm">Oracle Sources</h3>
          
          {/* Pyth Oracle */}
          <div className="card bg-base-200 shadow-sm">
            <div className="card-body p-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="badge badge-primary badge-sm">Pyth</div>
                  <span className="text-sm font-bold">${currentData.pyth.price.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <div className="text-xs text-success">{currentData.pyth.confidence}% confidence</div>
                  <div className="text-xs text-base-content/60">{currentData.pyth.lastUpdate}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Chainlink Oracle */}
          <div className="card bg-base-200 shadow-sm">
            <div className="card-body p-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="badge badge-secondary badge-sm">Chainlink</div>
                  <span className="text-sm font-bold">${currentData.chainlink.price.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <div className="text-xs text-success">{currentData.chainlink.confidence}% confidence</div>
                  <div className="text-xs text-base-content/60">{currentData.chainlink.lastUpdate}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Binance Oracle */}
          <div className="card bg-base-200 shadow-sm">
            <div className="card-body p-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="badge badge-accent badge-sm">Binance</div>
                  <span className="text-sm font-bold">${currentData.binance.price.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <div className="text-xs text-success">{currentData.binance.confidence}% confidence</div>
                  <div className="text-xs text-base-content/60">{currentData.binance.lastUpdate}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Oracle Status */}
        <div className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span className="text-xs">Multiple oracle sources ensure price accuracy and reliability</span>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Pyth Network integration</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Chainlink price feeds</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Binance Oracle support</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Weighted price aggregation</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Confidence scoring</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Price deviation detection</span>
          </div>
        </div>
      </div>
    </div>
  )
}
