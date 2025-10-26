'use client'

import { usePrivy } from '@privy-io/react-auth'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useChainId } from 'wagmi'

export default function LandingPage() {
  const { ready, authenticated, login } = usePrivy()
  const router = useRouter()
  const chainId = useChainId()
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Debug logs
  useEffect(() => {
    console.log('🔍 Landing Page Debug:', {
      ready,
      authenticated,
      chainId,
      isLoading
    })
  }, [ready, authenticated, chainId, isLoading])

  // Redirect if already authenticated
  useEffect(() => {
    if (ready) {
      console.log('✅ Privy is ready')
      setIsLoading(false)
      if (authenticated) {
        console.log('✅ User authenticated, redirecting...')
        router.push('/marketplace')
      }
    }
  }, [ready, authenticated, router])

  // Timeout fallback (si no carga en 10 segundos)
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!ready) {
        console.error('❌ Privy timeout - not ready after 10s')
        setError('Connection timeout. Please refresh the page.')
        setIsLoading(false)
      }
    }, 10000)
    
    return () => clearTimeout(timeout)
  }, [ready])

  const handleGoToApp = async () => {
    if (!authenticated) {
      try {
        console.log('🔐 Opening login modal...')
        await login()
      } catch (error) {
        console.error('❌ Login error:', error)
        setError('Failed to connect. Please try again.')
      }
    } else {
      router.push('/marketplace')
    }
  }

  // Error state
  if (error) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-red-600 via-pink-600 to-orange-600 flex items-center justify-center p-4">
        <div className="text-center bg-white rounded-2xl p-8 max-w-md">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
          >
            🔄 Reload Page
          </button>
        </div>
      </main>
    )
  }

  // Loading state
  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">⏳</div>
          <p className="text-xl font-semibold text-white mb-2">Loading Auktrafi...</p>
          <p className="text-sm text-white/70">Initializing Privy...</p>
          {!ready && (
            <div className="mt-4">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
          )}
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Logo/Icon */}
        <div className="mb-8">
          <div className="text-9xl mb-6">🏠</div>
        </div>

        {/* Title */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold text-white mb-6">
          Auktrafi
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-white/90 mb-12 font-medium">
          Decentralized Real Estate Reservations & Auctions
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
            <div className="text-4xl mb-3">🏗️</div>
            <h3 className="text-white font-bold text-lg mb-2">Own Properties</h3>
            <p className="text-white/80 text-sm">Create and manage your tokenized real estate vaults</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="text-white font-bold text-lg mb-2">Reserve</h3>
            <p className="text-white/80 text-sm">Stake PYUSD to book your dream property</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
            <div className="text-4xl mb-3">🏆</div>
            <h3 className="text-white font-bold text-lg mb-2">Bid & Win</h3>
            <p className="text-white/80 text-sm">Compete in auctions for exclusive reservations</p>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleGoToApp}
          disabled={!ready}
          className="group relative inline-flex items-center gap-3 px-12 py-6 bg-white text-purple-600 rounded-2xl font-bold text-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{authenticated ? 'Go to App' : 'Connect & Start'}</span>
          <svg 
            className="w-8 h-8 group-hover:translate-x-2 transition-transform" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        {/* Network Status */}
        {ready && (
          <div className="mt-8">
            <p className="text-white/70 text-sm">
              Connected to: <span className="font-bold">
                {chainId === 11155111 ? 'Sepolia' : chainId === 421614 ? 'Arbitrum Sepolia' : 'Ethereum'}
              </span>
            </p>
          </div>
        )}

        {/* Info Text */}
        <p className="mt-8 text-white/70 text-sm">
          Powered by <span className="font-bold">PYUSD and Hardhat</span>
        </p>
      </div>
    </main>
  )
}