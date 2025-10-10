import { Address } from 'viem'
import { u2uMainnet, u2uTestnet } from './config'

// ABI for Perps-DEX contract (simplified version)
export const PERPS_DEX_ABI = [
  // Events
  {
    type: 'event',
    name: 'PositionOpened',
    inputs: [
      { name: 'user', type: 'address', indexed: true },
      { name: 'pair', type: 'string', indexed: false },
      { name: 'side', type: 'uint8', indexed: false }, // 0 = long, 1 = short
      { name: 'size', type: 'uint256', indexed: false },
      { name: 'entryPrice', type: 'uint256', indexed: false },
      { name: 'leverage', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'PositionClosed',
    inputs: [
      { name: 'user', type: 'address', indexed: true },
      { name: 'positionId', type: 'uint256', indexed: false },
      { name: 'pnl', type: 'int256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'PriceUpdated',
    inputs: [
      { name: 'pair', type: 'string', indexed: false },
      { name: 'price', type: 'uint256', indexed: false },
      { name: 'timestamp', type: 'uint256', indexed: false },
    ],
  },

  // Functions
  {
    type: 'function',
    name: 'openPosition',
    inputs: [
      { name: 'pair', type: 'string' },
      { name: 'side', type: 'uint8' },
      { name: 'size', type: 'uint256' },
      { name: 'leverage', type: 'uint256' },
    ],
    outputs: [{ name: 'positionId', type: 'uint256' }],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    name: 'closePosition',
    inputs: [{ name: 'positionId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'getPosition',
    inputs: [{ name: 'positionId', type: 'uint256' }],
    outputs: [
      {
        name: 'position',
        type: 'tuple',
        components: [
          { name: 'user', type: 'address' },
          { name: 'pair', type: 'string' },
          { name: 'side', type: 'uint8' },
          { name: 'size', type: 'uint256' },
          { name: 'entryPrice', type: 'uint256' },
          { name: 'leverage', type: 'uint256' },
          { name: 'margin', type: 'uint256' },
          { name: 'isOpen', type: 'bool' },
          { name: 'timestamp', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getUserPositions',
    inputs: [{ name: 'user', type: 'address' }],
    outputs: [{ name: 'positionIds', type: 'uint256[]' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getCurrentPrice',
    inputs: [{ name: 'pair', type: 'string' }],
    outputs: [{ name: 'price', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'updatePrice',
    inputs: [
      { name: 'pair', type: 'string' },
      { name: 'price', type: 'uint256' },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'getPositionPnL',
    inputs: [{ name: 'positionId', type: 'uint256' }],
    outputs: [{ name: 'pnl', type: 'int256' }],
    stateMutability: 'view',
  },
] as const

// ABI for USDC token (ERC20 with faucet function)
export const USDC_ABI = [
  {
    type: 'function',
    name: 'balanceOf',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: 'balance', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'transfer',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: 'success', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'approve',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: 'success', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'allowance',
    inputs: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
    ],
    outputs: [{ name: 'allowance', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'transferFrom',
    inputs: [
      { name: 'from', type: 'address' },
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: 'success', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'name',
    inputs: [],
    outputs: [{ name: 'name', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'symbol',
    inputs: [],
    outputs: [{ name: 'symbol', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'decimals',
    inputs: [],
    outputs: [{ name: 'decimals', type: 'uint8' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'totalSupply',
    inputs: [],
    outputs: [{ name: 'totalSupply', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'faucet',
    inputs: [{ name: 'amount', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'mint',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'owner',
    inputs: [],
    outputs: [{ name: 'owner', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'transferOwnership',
    inputs: [{ name: 'newOwner', type: 'address' }],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'renounceOwnership',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    name: 'Transfer',
    inputs: [
      { name: 'from', type: 'address', indexed: true },
      { name: 'to', type: 'address', indexed: true },
      { name: 'value', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'Approval',
    inputs: [
      { name: 'owner', type: 'address', indexed: true },
      { name: 'spender', type: 'address', indexed: true },
      { name: 'value', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'OwnershipTransferred',
    inputs: [
      { name: 'previousOwner', type: 'address', indexed: true },
      { name: 'newOwner', type: 'address', indexed: true },
    ],
  },
] as const

// Contract addresses (deployed on U2U Testnet)
export const CONTRACT_ADDRESSES = {
  [u2uMainnet.id]: {
    perpsDex: '0x0000000000000000000000000000000000000000' as Address,
    usdc: '0x0000000000000000000000000000000000000000' as Address,
    oracle: '0x0000000000000000000000000000000000000000' as Address,
    fundingRateCalculator: '0x0000000000000000000000000000000000000000' as Address,
    marginManager: '0x0000000000000000000000000000000000000000' as Address,
    perpetualMarket: '0x0000000000000000000000000000000000000000' as Address,
    liquidationEngine: '0x0000000000000000000000000000000000000000' as Address,
    orochiOracle: '0x0000000000000000000000000000000000000000' as Address,
    mockERC20: '0x0000000000000000000000000000000000000000' as Address,
    peggedUSDT: '0x0000000000000000000000000000000000000000' as Address,
  },
    [u2uTestnet.id]: {
      perpsDex: '0x699e24B7CAf01Ff66F2d54F840b973c8139d28cA' as Address,
      usdc: '0xbCD941d7C1821F49017FE51c18E02108E727046c' as Address,
      oracle: '0x0C7773e3da0A72d1FFB76c7E1245BA7422bdcf5F' as Address,
      fundingRateCalculator: '0xc6193540C46A2777438aB149D830d1a1F4E779af' as Address,
      marginManager: '0xfb48EBA03C85B220736EA696F933b543d84Ba009' as Address,
      perpetualMarket: '0xbB1fd1541F750Ed89249077424813dd0F20BE501' as Address,
      liquidationEngine: '0x1d7850F1D50c6c82Ff1d3b9C9C0ebAe6149adb46' as Address,
      orochiOracle: '0x7B154b5412a0FADc67fd0D175661516f45DcD942' as Address,
      mockERC20: '0x83bE0856C996123AeFeF2DA1E3e8a9448eCA92a6' as Address,
      peggedUSDT: '0xdFAe88F8610a038AFcDF47A5BC77C0963C65087c' as Address,
      // HyperLiquid-Style Contracts
      movingAverageOracle: '0xa4b2E6645E67c92c7030b3EAb8e2e493ba64e643' as Address,
      onChainCLOB: '0x2b763A2c14D0A99330632f2fFe019a59550C9755' as Address,
      riskEngine: '0x65FeC6446b3AEa6Cff2F519869A961310bb2cf00' as Address,
      permissionlessMarketDeployment: '0x627443459a1E5F2f318996EA0B02E7634103aC47' as Address,
      hyperLiquidStylePerps: '0xB81A69D29b0Ed5333817eF7BF292F411F40Af4C1' as Address,
    },
}

// Position data structure
export interface Position {
  user: Address
  pair: string
  side: 0 | 1 // 0 = long, 1 = short
  size: bigint
  entryPrice: bigint
  leverage: bigint
  margin: bigint
  isOpen: boolean
  timestamp: bigint
}

// Trading functions
export const TRADING_FUNCTIONS = {
  openPosition: 'openPosition',
  closePosition: 'closePosition',
  getPosition: 'getPosition',
  getUserPositions: 'getUserPositions',
  getCurrentPrice: 'getCurrentPrice',
  getPositionPnL: 'getPositionPnL',
} as const

// USDC functions
export const USDC_FUNCTIONS = {
  balanceOf: 'balanceOf',
  transfer: 'transfer',
  approve: 'approve',
  allowance: 'allowance',
  transferFrom: 'transferFrom',
  name: 'name',
  symbol: 'symbol',
  decimals: 'decimals',
  totalSupply: 'totalSupply',
  faucet: 'faucet',
  mint: 'mint',
  owner: 'owner',
  transferOwnership: 'transferOwnership',
  renounceOwnership: 'renounceOwnership',
} as const

// ERC20 ABI (for USDC, USDT, and other tokens)
export const ERC20_ABI = [
  {
    type: 'function',
    name: 'balanceOf',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: 'balance', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'decimals',
    inputs: [],
    outputs: [{ name: 'decimals', type: 'uint8' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'symbol',
    inputs: [],
    outputs: [{ name: 'symbol', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'name',
    inputs: [],
    outputs: [{ name: 'name', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'totalSupply',
    inputs: [],
    outputs: [{ name: 'totalSupply', type: 'uint256' }],
    stateMutability: 'view',
  },
] as const

// Token configurations
export const TOKEN_CONFIG = {
  [u2uTestnet.id]: {
    U2U: {
      symbol: 'U2U',
      name: 'U2U Token',
      decimals: 18,
      address: 'native' as const,
      isNative: true,
    },
    USDC: {
      symbol: 'USDC',
      name: 'USD Coin',
      decimals: 6,
      address: '0xbCD941d7C1821F49017FE51c18E02108E727046c' as Address,
      isNative: false,
    },
    USDT: {
      symbol: 'USDT',
      name: 'Pegged USDT',
      decimals: 6,
      address: '0xdFAe88F8610a038AFcDF47A5BC77C0963C65087c' as Address,
      isNative: false,
    },
  },
} as const
