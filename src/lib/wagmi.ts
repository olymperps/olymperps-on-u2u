import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { u2uMainnet, u2uTestnet } from './config'

export const config = getDefaultConfig({
  appName: 'OlymPerps DEX',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'your-project-id',
  chains: [u2uTestnet, u2uMainnet],
  ssr: true, // If your dApp uses server side rendering (SSR)
})
