'use client'

import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther, formatEther } from 'viem'
import { PERPS_DEX_ABI, USDC_ABI, CONTRACT_ADDRESSES, Position } from '@/lib/contracts'
import { useChainId } from 'wagmi'

export function usePerpsDex() {
  const { address } = useAccount()
  const chainId = useChainId()
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const contracts = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES]

  // Get user's USDC balance
  const { data: usdcBalance } = useReadContract({
    address: contracts?.usdc,
    abi: USDC_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!contracts?.usdc,
    },
  })

  // Get current price for a trading pair
  const useCurrentPrice = (pair: string) => {
    return useReadContract({
      address: contracts?.perpsDex,
      abi: PERPS_DEX_ABI,
      functionName: 'getCurrentPrice',
      args: [pair],
      query: {
        enabled: !!contracts?.perpsDex,
      },
    })
  }

  // Get user's positions
  const { data: userPositions } = useReadContract({
    address: contracts?.perpsDex,
    abi: PERPS_DEX_ABI,
    functionName: 'getUserPositions',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!contracts?.perpsDex,
    },
  })

  // Get specific position details
  const usePosition = (positionId: bigint) => {
    return useReadContract({
      address: contracts?.perpsDex,
      abi: PERPS_DEX_ABI,
      functionName: 'getPosition',
      args: [positionId],
      query: {
        enabled: !!contracts?.perpsDex,
      },
    })
  }

  // Get position PnL
  const usePositionPnL = (positionId: bigint) => {
    return useReadContract({
      address: contracts?.perpsDex,
      abi: PERPS_DEX_ABI,
      functionName: 'getPositionPnL',
      args: [positionId],
      query: {
        enabled: !!contracts?.perpsDex,
      },
    })
  }

  // Open a new position
  const openPosition = async (
    pair: string,
    side: 0 | 1, // 0 = long, 1 = short
    size: string, // in USD
    leverage: string
  ) => {
    if (!contracts?.perpsDex) {
      throw new Error('Contract not deployed')
    }

    try {
      const sizeInWei = parseEther(size)
      const leverageInWei = parseEther(leverage)

      await writeContract({
        address: contracts.perpsDex,
        abi: PERPS_DEX_ABI,
        functionName: 'openPosition',
        args: [pair, side, sizeInWei, leverageInWei],
        value: parseEther('0.01'), // Small ETH for gas
      })
    } catch (err) {
      console.error('Error opening position:', err)
      throw err
    }
  }

  // Close a position
  const closePosition = async (positionId: bigint) => {
    if (!contracts?.perpsDex) {
      throw new Error('Contract not deployed')
    }

    try {
      await writeContract({
        address: contracts.perpsDex,
        abi: PERPS_DEX_ABI,
        functionName: 'closePosition',
        args: [positionId],
      })
    } catch (err) {
      console.error('Error closing position:', err)
      throw err
    }
  }

  // Approve USDC spending
  const approveUSDC = async (amount: string) => {
    if (!contracts?.usdc || !contracts?.perpsDex) {
      throw new Error('Contracts not deployed')
    }

    try {
      const amountInWei = parseEther(amount)
      await writeContract({
        address: contracts.usdc,
        abi: USDC_ABI,
        functionName: 'approve',
        args: [contracts.perpsDex, amountInWei],
      })
    } catch (err) {
      console.error('Error approving USDC:', err)
      throw err
    }
  }

  // Check USDC allowance
  const { data: usdcAllowance } = useReadContract({
    address: contracts?.usdc,
    abi: USDC_ABI,
    functionName: 'allowance',
    args: address && contracts?.perpsDex ? [address, contracts.perpsDex] : undefined,
    query: {
      enabled: !!address && !!contracts?.usdc && !!contracts?.perpsDex,
    },
  })

  return {
    // Contract addresses
    contracts,
    
    // User data
    usdcBalance: usdcBalance ? formatEther(usdcBalance) : '0',
    usdcAllowance: usdcAllowance ? formatEther(usdcAllowance) : '0',
    userPositions: userPositions || [],
    
    // Functions
    useCurrentPrice,
    usePosition,
    usePositionPnL,
    openPosition,
    closePosition,
    approveUSDC,
    
    // Transaction state
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
    
    // Helper functions
    formatEther,
    parseEther,
  }
}

// Hook for managing a specific position
export function usePositionData(positionId: bigint) {
  const { usePosition, usePositionPnL } = usePerpsDex()
  
  const { data: position, isLoading: positionLoading } = usePosition(positionId)
  const { data: pnl, isLoading: pnlLoading } = usePositionPnL(positionId)
  
  return {
    position: position as Position | undefined,
    pnl: pnl ? Number(formatEther(pnl)) : 0,
    isLoading: positionLoading || pnlLoading,
  }
}

// Hook for price data
export function useTradingPrice(pair: string) {
  const { useCurrentPrice } = usePerpsDex()
  const { data: price, isLoading } = useCurrentPrice(pair)
  
  return {
    price: price ? formatEther(price) : '0',
    isLoading,
  }
}
