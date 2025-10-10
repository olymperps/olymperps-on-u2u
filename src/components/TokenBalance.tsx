'use client'

import { useTokenBalance } from '@/hooks/useTokenBalance'
import { useAccount } from 'wagmi'

interface TokenBalanceProps {
  tokenSymbol: 'U2U' | 'USDC' | 'USDT'
  showSymbol?: boolean
  className?: string
}

export function TokenBalance({ tokenSymbol, showSymbol = true, className = '' }: TokenBalanceProps) {
  const { address } = useAccount()
  const { balance, formatted, symbol, isLoading } = useTokenBalance(tokenSymbol)
  
  if (!address) {
    return (
      <div className={`text-sm text-gray-500 ${className}`}>
        Connect wallet to view balance
      </div>
    )
  }
  
  if (isLoading) {
    return (
      <div className={`text-sm text-gray-500 ${className}`}>
        Loading...
      </div>
    )
  }
  
  return (
    <div className={`text-sm ${className}`}>
      <span className="font-mono">{formatted}</span>
      {showSymbol && <span className="ml-1 text-gray-500">{symbol}</span>}
    </div>
  )
}

export function AllTokenBalances({ className = '' }: { className?: string }) {
  const { address } = useAccount()
  
  if (!address) {
    return (
      <div className={`text-sm text-gray-500 ${className}`}>
        Connect wallet to view balances
      </div>
    )
  }
  
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">U2U:</span>
        <TokenBalance tokenSymbol="U2U" showSymbol={false} />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">USDC:</span>
        <TokenBalance tokenSymbol="USDC" showSymbol={false} />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">USDT:</span>
        <TokenBalance tokenSymbol="USDT" showSymbol={false} />
      </div>
    </div>
  )
}
