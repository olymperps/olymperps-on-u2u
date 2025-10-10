'use client'

import { CONTRACT_ADDRESSES } from '@/lib/contracts'
import { u2uTestnet } from '@/lib/config'
import { useAccount } from 'wagmi'

export function ContractInfo() {
  const { address } = useAccount()
  const contracts = CONTRACT_ADDRESSES[u2uTestnet.id]
  
  if (!address) {
    return (
      <div className="card bg-base-200 shadow-sm">
        <div className="card-body p-4">
          <h3 className="card-title text-sm mb-2">Contract Addresses</h3>
          <p className="text-sm text-gray-500">Connect wallet to view contract info</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="card bg-base-200 shadow-sm">
      <div className="card-body p-4">
            <h3 className="card-title text-sm mb-2">HyperLiquid-Style Contracts (U2U Testnet)</h3>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="font-medium">PerpsDex:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.perpsDex}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-blue-600 hover:text-blue-800 link"
            >
              {contracts.perpsDex.slice(0, 6)}...{contracts.perpsDex.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">USDC:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.usdc}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-green-600 hover:text-green-800 link"
            >
              {contracts.usdc.slice(0, 6)}...{contracts.usdc.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">USDT:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.peggedUSDT}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-yellow-600 hover:text-yellow-800 link"
            >
              {contracts.peggedUSDT.slice(0, 6)}...{contracts.peggedUSDT.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">Oracle:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.oracle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-purple-600 hover:text-purple-800 link"
            >
              {contracts.oracle.slice(0, 6)}...{contracts.oracle.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">MarginManager:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.marginManager}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-orange-600 hover:text-orange-800 link"
            >
              {contracts.marginManager.slice(0, 6)}...{contracts.marginManager.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">PerpetualMarket:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.perpetualMarket}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-pink-600 hover:text-pink-800 link"
            >
              {contracts.perpetualMarket.slice(0, 6)}...{contracts.perpetualMarket.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">MovingAverageOracle:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.movingAverageOracle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-blue-600 hover:text-blue-800 link"
            >
              {contracts.movingAverageOracle.slice(0, 6)}...{contracts.movingAverageOracle.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">OnChainCLOB:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.onChainCLOB}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-green-600 hover:text-green-800 link"
            >
              {contracts.onChainCLOB.slice(0, 6)}...{contracts.onChainCLOB.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">RiskEngine:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.riskEngine}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-purple-600 hover:text-purple-800 link"
            >
              {contracts.riskEngine.slice(0, 6)}...{contracts.riskEngine.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">PermissionlessMarket:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.permissionlessMarketDeployment}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-orange-600 hover:text-orange-800 link"
            >
              {contracts.permissionlessMarketDeployment.slice(0, 6)}...{contracts.permissionlessMarketDeployment.slice(-4)}
            </a>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-medium">HyperLiquidStylePerps:</span>
            <a 
              href={`https://testnet.u2uscan.xyz/address/${contracts.hyperLiquidStylePerps}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-red-600 hover:text-red-800 link"
            >
              {contracts.hyperLiquidStylePerps.slice(0, 6)}...{contracts.hyperLiquidStylePerps.slice(-4)}
            </a>
          </div>
        </div>
        <div className="mt-3 pt-2 border-t border-base-300">
          <p className="text-xs text-gray-500">
            Network: U2U Testnet (Chain ID: 2484)
          </p>
          <p className="text-xs text-gray-500">
            Explorer: <a href="https://testnet.u2uscan.xyz" target="_blank" rel="noopener noreferrer" className="link link-primary">testnet.u2uscan.xyz</a>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            💡 Click on contract addresses to view on explorer
          </p>
        </div>
      </div>
    </div>
  )
}
