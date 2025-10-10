'use client'

import { useAccount, useReadContract } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/lib/contracts'
import { u2uTestnet } from '@/lib/config'

// RiskEngine ABI (simplified)
const RISK_ENGINE_ABI = [
  {
    type: 'function',
    name: 'getUserRiskProfile',
    inputs: [{ name: 'user', type: 'address' }],
    outputs: [
      {
        name: 'profile',
        type: 'tuple',
        components: [
          { name: 'user', type: 'address' },
          { name: 'totalMargin', type: 'uint256' },
          { name: 'totalExposure', type: 'uint256' },
          { name: 'maxLeverageUsed', type: 'uint256' },
          { name: 'riskScore', type: 'uint256' },
          { name: 'isHighRisk', type: 'bool' },
          { name: 'lastUpdate', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getMarketRisk',
    inputs: [{ name: 'symbol', type: 'string' }],
    outputs: [
      {
        name: 'risk',
        type: 'tuple',
        components: [
          { name: 'symbol', type: 'string' },
          { name: 'openInterest', type: 'uint256' },
          { name: 'maxOpenInterest', type: 'uint256' },
          { name: 'priceVolatility', type: 'uint256' },
          { name: 'fundingRate', type: 'uint256' },
          { name: 'isHalted', type: 'bool' },
          { name: 'lastUpdate', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getGlobalRiskMetrics',
    inputs: [],
    outputs: [
      { name: 'totalOpenInterest', type: 'uint256' },
      { name: 'totalMargin', type: 'uint256' },
      { name: 'totalExposure', type: 'uint256' },
      { name: 'globalMaxLeverage', type: 'uint256' },
      { name: 'globalMinMarginRatio', type: 'uint256' },
    ],
    stateMutability: 'view',
  },
] as const

interface RiskManagementPanelProps {
  selectedPair: string
}

export function RiskManagementPanel({ selectedPair }: RiskManagementPanelProps) {
  const { address } = useAccount()

  // Get user risk profile
  const { data: userRiskProfile } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].riskEngine,
    abi: RISK_ENGINE_ABI,
    functionName: 'getUserRiskProfile',
    args: address ? [address] : undefined,
    chainId: u2uTestnet.id,
    query: {
      enabled: !!address,
    },
  })

  // Get market risk
  const { data: marketRisk } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].riskEngine,
    abi: RISK_ENGINE_ABI,
    functionName: 'getMarketRisk',
    args: [selectedPair],
    chainId: u2uTestnet.id,
  })

  // Get global risk metrics
  const { data: globalRiskMetrics } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].riskEngine,
    abi: RISK_ENGINE_ABI,
    functionName: 'getGlobalRiskMetrics',
    chainId: u2uTestnet.id,
  })

  const formatValue = (value: bigint | undefined) => {
    if (!value) return '0'
    return (Number(value) / 1e18).toFixed(2)
  }

  const formatPercentage = (value: bigint | undefined) => {
    if (!value) return '0.00%'
    return `${(Number(value) / 100).toFixed(2)}%`
  }

  const getRiskLevel = (riskScore: bigint | undefined) => {
    if (!riskScore) return { level: 'Unknown', color: 'text-base-content/60' }
    
    const score = Number(riskScore)
    if (score < 3000) return { level: 'Low', color: 'text-success' }
    if (score < 6000) return { level: 'Medium', color: 'text-warning' }
    if (score < 8000) return { level: 'High', color: 'text-error' }
    return { level: 'Critical', color: 'text-error' }
  }

  const getLeverageColor = (leverage: bigint | undefined) => {
    if (!leverage) return 'text-base-content/60'
    
    const lev = Number(leverage)
    if (lev <= 5) return 'text-success'
    if (lev <= 20) return 'text-warning'
    return 'text-error'
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Risk Management</h2>
        <div className="text-sm text-base-content/60 mb-4">
          Advanced risk monitoring and management
        </div>

        {/* User Risk Profile */}
        {userRiskProfile && (
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-3">Your Risk Profile</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Risk Score</div>
                <div className={`stat-value text-lg ${getRiskLevel(userRiskProfile.riskScore).color}`}>
                  {formatValue(userRiskProfile.riskScore)}
                </div>
                <div className="stat-desc">
                  {getRiskLevel(userRiskProfile.riskScore).level} Risk
                </div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Max Leverage Used</div>
                <div className={`stat-value text-lg ${getLeverageColor(userRiskProfile.maxLeverageUsed)}`}>
                  {formatValue(userRiskProfile.maxLeverageUsed)}x
                </div>
                <div className="stat-desc">
                  {userRiskProfile.isHighRisk ? 'High Risk User' : 'Normal Risk'}
                </div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Total Margin</div>
                <div className="stat-value text-lg">
                  ${formatValue(userRiskProfile.totalMargin)}
                </div>
                <div className="stat-desc">USD Value</div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Total Exposure</div>
                <div className="stat-value text-lg">
                  ${formatValue(userRiskProfile.totalExposure)}
                </div>
                <div className="stat-desc">USD Value</div>
              </div>
            </div>
          </div>
        )}

        {/* Market Risk */}
        {marketRisk && (
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-3">Market Risk: {selectedPair}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Open Interest</div>
                <div className="stat-value text-lg">
                  ${formatValue(marketRisk.openInterest)}
                </div>
                <div className="stat-desc">
                  {formatPercentage((marketRisk.openInterest * 10000n) / marketRisk.maxOpenInterest)} of limit
                </div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Price Volatility</div>
                <div className="stat-value text-lg">
                  {formatPercentage(marketRisk.priceVolatility)}
                </div>
                <div className="stat-desc">24h Volatility</div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Funding Rate</div>
                <div className={`stat-value text-lg ${marketRisk.fundingRate > 0n ? 'text-success' : 'text-error'}`}>
                  {formatPercentage(marketRisk.fundingRate)}
                </div>
                <div className="stat-desc">8h Rate</div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Market Status</div>
                <div className={`stat-value text-lg ${marketRisk.isHalted ? 'text-error' : 'text-success'}`}>
                  {marketRisk.isHalted ? 'Halted' : 'Active'}
                </div>
                <div className="stat-desc">
                  {marketRisk.isHalted ? 'Trading Suspended' : 'Normal Trading'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Global Risk Metrics */}
        {globalRiskMetrics && (
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-3">Global Risk Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Total Open Interest</div>
                <div className="stat-value text-lg">
                  ${formatValue(globalRiskMetrics[0])}
                </div>
                <div className="stat-desc">Across All Markets</div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Total Margin</div>
                <div className="stat-value text-lg">
                  ${formatValue(globalRiskMetrics[1])}
                </div>
                <div className="stat-desc">User Deposits</div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Total Exposure</div>
                <div className="stat-value text-lg">
                  ${formatValue(globalRiskMetrics[2])}
                </div>
                <div className="stat-desc">Position Values</div>
              </div>
              
              <div className="stat bg-base-200 rounded-lg">
                <div className="stat-title">Max Leverage</div>
                <div className="stat-value text-lg">
                  {formatValue(globalRiskMetrics[3])}x
                </div>
                <div className="stat-desc">Global Limit</div>
              </div>
            </div>
          </div>
        )}

        {/* Risk Features */}
        <div className="p-4 bg-base-200 rounded-lg">
          <h4 className="font-bold text-sm mb-2">Risk Management Features:</h4>
          <ul className="text-xs text-base-content/60 space-y-1">
            <li>• Isolated margin per position</li>
            <li>• Partial liquidation system</li>
            <li>• Dynamic margin requirements</li>
            <li>• Circuit breaker protection</li>
            <li>• Real-time risk monitoring</li>
            <li>• Portfolio risk assessment</li>
          </ul>
        </div>

        {/* Risk Warnings */}
        <div className="mt-4 space-y-2">
          {userRiskProfile && userRiskProfile.isHighRisk && (
            <div className="alert alert-warning">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <div>
                <h3 className="font-bold">High Risk User</h3>
                <div className="text-xs">Your account is flagged as high risk. Please manage your positions carefully.</div>
              </div>
            </div>
          )}
          
          {marketRisk && marketRisk.isHalted && (
            <div className="alert alert-error">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-bold">Trading Halted</h3>
                <div className="text-xs">Trading for {selectedPair} is currently suspended due to risk conditions.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
