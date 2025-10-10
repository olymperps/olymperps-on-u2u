import { defineChain } from 'viem'

// U2U Network configurations
export const u2uMainnet = defineChain({
  id: 39,
  name: 'U2U Mainnet',
  nativeCurrency: {
    decimals: 18,
    name: 'U2U',
    symbol: 'U2U',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc-mainnet.uniultra.xyz'],
    },
    public: {
      http: ['https://rpc-mainnet.uniultra.xyz'],
    },
  },
  blockExplorers: {
    default: {
      name: 'U2U Explorer',
      url: 'https://u2uscan.xyz',
    },
  },
  testnet: false,
})

export const u2uTestnet = defineChain({
  id: 2484,
  name: 'U2U Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'U2U',
    symbol: 'U2U',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc-testnet.uniultra.xyz'],
    },
    public: {
      http: ['https://rpc-testnet.uniultra.xyz'],
    },
  },
  blockExplorers: {
    default: {
      name: 'U2U Testnet Explorer',
      url: 'https://testnet.u2uscan.xyz',
    },
  },
  testnet: true,
})

// Orochi Oracle configuration
export const OROCHI_ORACLE_CONFIG = {
  apiUrl: 'https://oracle.orochi.network',
  // Add your API key here when available
  apiKey: process.env.NEXT_PUBLIC_OROCHI_API_KEY || '',
}

// Perps-DEX contract addresses
export const CONTRACT_ADDRESSES = {
  [u2uMainnet.id]: {
    perpsDex: '0x0000000000000000000000000000000000000000', // To be deployed
    oracle: '0x0000000000000000000000000000000000000000', // To be deployed
    usdc: '0x0000000000000000000000000000000000000000', // To be deployed
  },
  [u2uTestnet.id]: {
    perpsDex: '0x0000000000000000000000000000000000000000', // To be deployed
    oracle: '0x0000000000000000000000000000000000000000', // To be deployed
    usdc: '0xbCD941d7C1821F49017FE51c18E02108E727046c', // Deployed USDC contract
  },
}

// Supported trading pairs
export const TRADING_PAIRS = [
  {
    id: 'BTC/USD',
    base: 'BTC',
    quote: 'USD',
    symbol: 'BTCUSD',
    decimals: 8,
  },
  {
    id: 'ETH/USD',
    base: 'ETH',
    quote: 'USD',
    symbol: 'ETHUSD',
    decimals: 8,
  },
  {
    id: 'U2U/USD',
    base: 'U2U',
    quote: 'USD',
    symbol: 'U2UUSD',
    decimals: 8,
  },
]

// Default configuration
export const DEFAULT_CONFIG = {
  chains: [u2uTestnet, u2uMainnet],
  defaultChain: u2uTestnet,
}
