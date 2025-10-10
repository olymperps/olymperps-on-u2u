'use client'

import { useAccount, useChainId } from 'wagmi'
import { u2uMainnet, u2uTestnet } from '@/lib/config'

export function NetworkStatus() {
  const { isConnected } = useAccount()
  const chainId = useChainId()

  const getNetworkInfo = () => {
    switch (chainId) {
      case u2uMainnet.id:
        return {
          name: 'U2U Mainnet',
          color: 'text-success',
          badge: 'badge-success',
        }
      case u2uTestnet.id:
        return {
          name: 'U2U Testnet',
          color: 'text-warning',
          badge: 'badge-warning',
        }
      default:
        return {
          name: 'Unsupported Network',
          color: 'text-error',
          badge: 'badge-error',
        }
    }
  }

  const networkInfo = getNetworkInfo()

  if (!isConnected) {
    return (
      <div className="hidden sm:flex items-center gap-2">
        <div className="badge badge-ghost">Not Connected</div>
      </div>
    )
  }

  return (
    <div className="hidden sm:flex items-center gap-2">
      <div className={`badge ${networkInfo.badge}`}>
        {networkInfo.name}
      </div>
      <div className="text-xs text-base-content/60 hidden md:block">
        Chain ID: {chainId}
      </div>
    </div>
  )
}
