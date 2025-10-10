import { useReadContract, useBalance } from 'wagmi'
import { useAccount } from 'wagmi'
import { CONTRACT_ADDRESSES, ERC20_ABI, TOKEN_CONFIG } from '@/lib/contracts'
import { u2uTestnet } from '@/lib/config'

export function useTokenBalance(tokenSymbol: 'U2U' | 'USDC' | 'USDT') {
  const { address } = useAccount()
  const chainId = u2uTestnet.id
  
  const tokenConfig = TOKEN_CONFIG[chainId][tokenSymbol]
  
  // For native U2U token
  const { data: nativeBalance, isLoading: nativeLoading } = useBalance({
    address,
    chainId,
    query: {
      enabled: tokenConfig.isNative && !!address,
    },
  })
  
  // For ERC20 tokens (USDC, USDT)
  const { data: erc20Balance, isLoading: erc20Loading } = useReadContract({
    address: tokenConfig.isNative ? undefined : tokenConfig.address,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId,
    query: {
      enabled: !tokenConfig.isNative && !!address,
    },
  })
  
  const balance = tokenConfig.isNative ? nativeBalance?.value : erc20Balance
  const decimals = tokenConfig.decimals
  
  return {
    balance,
    decimals,
    symbol: tokenConfig.symbol,
    name: tokenConfig.name,
    formatted: balance ? formatTokenAmount(balance, decimals) : '0',
    isLoading: tokenConfig.isNative ? nativeLoading : erc20Loading,
  }
}

function formatTokenAmount(amount: bigint, decimals: number): string {
  const divisor = BigInt(10 ** decimals)
  const wholePart = amount / divisor
  const fractionalPart = amount % divisor
  
  if (fractionalPart === 0n) {
    return wholePart.toString()
  }
  
  const fractionalStr = fractionalPart.toString().padStart(decimals, '0')
  const trimmedFractional = fractionalStr.replace(/0+$/, '')
  
  if (trimmedFractional === '') {
    return wholePart.toString()
  }
  
  return `${wholePart}.${trimmedFractional}`
}

export function useAllTokenBalances() {
  const u2uBalance = useTokenBalance('U2U')
  const usdcBalance = useTokenBalance('USDC')
  const usdtBalance = useTokenBalance('USDT')
  
  return {
    U2U: u2uBalance,
    USDC: usdcBalance,
    USDT: usdtBalance,
  }
}
