import { useReadContract, useWriteContract, useAccount } from 'wagmi'
import { parseUnits, formatUnits } from 'viem'
import { USDC_ABI, CONTRACT_ADDRESSES } from '@/lib/contracts'
import { u2uTestnet } from '@/lib/config'

// USDC Contract Hook
export function useUSDC() {
  const { address } = useAccount()
  const { writeContract } = useWriteContract()

  const usdcAddress = CONTRACT_ADDRESSES[u2uTestnet.id].usdc

  // Read functions
  const { data: balance, refetch: refetchBalance } = useReadContract({
    address: usdcAddress,
    abi: USDC_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  })

  const { data: name } = useReadContract({
    address: usdcAddress,
    abi: USDC_ABI,
    functionName: 'name',
  })

  const { data: symbol } = useReadContract({
    address: usdcAddress,
    abi: USDC_ABI,
    functionName: 'symbol',
  })

  const { data: decimals } = useReadContract({
    address: usdcAddress,
    abi: USDC_ABI,
    functionName: 'decimals',
  })

  const { data: totalSupply } = useReadContract({
    address: usdcAddress,
    abi: USDC_ABI,
    functionName: 'totalSupply',
  })

  const { data: owner } = useReadContract({
    address: usdcAddress,
    abi: USDC_ABI,
    functionName: 'owner',
  })

  // Write functions
  const faucet = async (amount: number) => {
    if (!decimals) return
    const amountInWei = parseUnits(amount.toString(), decimals)
    
    return writeContract({
      address: usdcAddress,
      abi: USDC_ABI,
      functionName: 'faucet',
      args: [amountInWei],
    })
  }

  const transfer = async (to: string, amount: number) => {
    if (!decimals) return
    const amountInWei = parseUnits(amount.toString(), decimals)
    
    return writeContract({
      address: usdcAddress,
      abi: USDC_ABI,
      functionName: 'transfer',
      args: [to as `0x${string}`, amountInWei],
    })
  }

  const approve = async (spender: string, amount: number) => {
    if (!decimals) return
    const amountInWei = parseUnits(amount.toString(), decimals)
    
    return writeContract({
      address: usdcAddress,
      abi: USDC_ABI,
      functionName: 'approve',
      args: [spender as `0x${string}`, amountInWei],
    })
  }

  const mint = async (to: string, amount: number) => {
    if (!decimals) return
    const amountInWei = parseUnits(amount.toString(), decimals)
    
    return writeContract({
      address: usdcAddress,
      abi: USDC_ABI,
      functionName: 'mint',
      args: [to as `0x${string}`, amountInWei],
    })
  }

  const transferOwnership = async (newOwner: string) => {
    return writeContract({
      address: usdcAddress,
      abi: USDC_ABI,
      functionName: 'transferOwnership',
      args: [newOwner as `0x${string}`],
    })
  }

  const renounceOwnership = async () => {
    return writeContract({
      address: usdcAddress,
      abi: USDC_ABI,
      functionName: 'renounceOwnership',
      args: [],
    })
  }

  // Helper functions
  const formatBalance = (balance?: bigint) => {
    if (!balance || !decimals) return '0'
    return formatUnits(balance, decimals)
  }

  const formatTotalSupply = (supply?: bigint) => {
    if (!supply || !decimals) return '0'
    return formatUnits(supply, decimals)
  }

  return {
    // Contract info
    address: usdcAddress,
    name,
    symbol,
    decimals,
    totalSupply,
    owner,
    
    // User balance
    balance,
    formattedBalance: formatBalance(balance),
    
    // Helper functions
    formatBalance,
    formatTotalSupply,
    refetchBalance,
    
    // Write functions
    faucet,
    transfer,
    approve,
    mint,
    transferOwnership,
    renounceOwnership,
  }
}

// USDC Balance Hook (simplified)
export function useUSDCBalance() {
  const { address } = useAccount()
  const { data: balance, refetch } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].usdc,
    abi: USDC_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  })

  const { data: decimals } = useReadContract({
    address: CONTRACT_ADDRESSES[u2uTestnet.id].usdc,
    abi: USDC_ABI,
    functionName: 'decimals',
  })

  const formattedBalance = balance && decimals ? formatUnits(balance, decimals) : '0'

  return {
    balance,
    formattedBalance,
    refetch,
  }
}

// USDC Faucet Hook (for testing)
export function useUSDCFaucet() {
  const { writeContract } = useWriteContract()
  const { refetch } = useUSDCBalance()

  const faucet = async (amount: number) => {
    const amountInWei = parseUnits(amount.toString(), 6) // USDC has 6 decimals
    
    const result = await writeContract({
      address: CONTRACT_ADDRESSES[u2uTestnet.id].usdc,
      abi: USDC_ABI,
      functionName: 'faucet',
      args: [amountInWei],
    })

    // Refetch balance after faucet
    setTimeout(() => {
      refetch()
    }, 2000)

    return result
  }

  return {
    faucet,
  }
}
