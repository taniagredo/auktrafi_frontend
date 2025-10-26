'use client'

import { PrivyProvider as BasePrivyProvider } from '@privy-io/react-auth'
import { WagmiProvider } from '@privy-io/wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from '@/config/wagmi'
import { ReactNode, useEffect } from 'react'
import { mainnet, arbitrum, sepolia, arbitrumSepolia } from 'wagmi/chains'

const queryClient = new QueryClient()

function PrivyDebug() {
  useEffect(() => {
    const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID
    console.log('🔍 Privy Config Check:')
    console.log('- App ID exists:', !!appId)
    console.log('- App ID value:', appId)
    console.log('- Domain:', typeof window !== 'undefined' ? window.location.origin : 'SSR')
    
    if (!appId || appId === 'your-privy-app-id') {
      console.error('❌ PRIVY NOT CONFIGURED!')
      console.error('Set NEXT_PUBLIC_PRIVY_APP_ID in .env.local')
    }
  }, [])
  
  return null
}

export function Providers({ children }: { children: ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID || 'clpnr8ut30013jt0fx4m6eu6c'

  return (
    <BasePrivyProvider
      appId={appId}
      config={{
        loginMethods: ['email', 'wallet', 'google', 'passkey'],
        appearance: {
          theme: 'light',
          accentColor: '#2563eb',
          logo: 'https://auktrafi.xyz/logo.png',
          walletChainType: 'ethereum-only',
        },
        embeddedWallets: {
          createOnLogin: 'users-without-wallets',
        },
        defaultChain: arbitrumSepolia,
        supportedChains: [mainnet, arbitrum, sepolia, arbitrumSepolia],
      }}
    >
      <PrivyDebug />
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={config}>
          {children}
        </WagmiProvider>
      </QueryClientProvider>
    </BasePrivyProvider>
  )
}