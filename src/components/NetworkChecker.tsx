'use client'

import { useChainId, useSwitchChain } from 'wagmi'
import { sepolia, arbitrumSepolia } from 'wagmi/chains'
import { CONTRACT_ADDRESSES } from '@/config/wagmi'
import { useState, useEffect } from 'react'

const SUPPORTED_CHAINS = [
  { 
    chain: sepolia, 
    label: 'Sepolia', 
    icon: '⟠', 
    color: 'bg-blue-100 text-blue-800 border-blue-300',
    factory: '0x2B7399bce5fCa0715d98D0aD3FD4661AA261fD6E'
  },
  { 
    chain: arbitrumSepolia, 
    label: 'Arbitrum Sepolia', 
    icon: '🔷', 
    color: 'bg-purple-100 text-purple-800 border-purple-300',
    factory: '0x3d948AEE9A3eC7760e05A09797691079dE6B4E59'
  },
]

export function NetworkChecker() {
  const chainId = useChainId()
  const { switchChain, isPending } = useSwitchChain()
  const [showWarning, setShowWarning] = useState(false)

  const isSupported = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES] !== '0x0000000000000000000000000000000000000000'
  const currentNetwork = SUPPORTED_CHAINS.find(n => n.chain.id === chainId)

  useEffect(() => {
    // Show warning after 2 seconds if on wrong network
    if (!isSupported) {
      const timer = setTimeout(() => setShowWarning(true), 2000)
      return () => clearTimeout(timer)
    } else {
      setShowWarning(false)
    }
  }, [isSupported])

  if (!showWarning || isSupported) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-slide-up">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Wrong Network Detected
          </h2>
          <p className="text-gray-600">
            Please switch to a supported network to use Auktrafi
          </p>
        </div>

        {/* Current Network */}
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-red-700 font-semibold mb-1">Currently Connected:</p>
          <p className="text-lg font-bold text-red-900">
            {currentNetwork?.label || `Chain ID ${chainId}`}
          </p>
          <p className="text-xs text-red-600 mt-1">
            ❌ Not deployed on this network
          </p>
        </div>

        {/* Supported Networks */}
        <div className="space-y-3 mb-6">
          <p className="text-sm font-semibold text-gray-700">Switch to:</p>
          {SUPPORTED_CHAINS.map((network) => (
            <button
              key={network.chain.id}
              onClick={() => switchChain({ chainId: network.chain.id })}
              disabled={isPending}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all hover:shadow-lg disabled:opacity-50 ${network.color}`}
            >
              <span className="text-3xl">{network.icon}</span>
              <div className="flex-1 text-left">
                <p className="font-bold">{network.label}</p>
                <p className="text-xs opacity-75">Chain ID: {network.chain.id}</p>
                <p className="text-xs opacity-75 font-mono">Factory: {network.factory.slice(0, 10)}...</p>
              </div>
              {isPending ? (
                <span className="text-xl animate-spin">⏳</span>
              ) : (
                <span className="text-xl">→</span>
              )}
            </button>
          ))}
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-900 font-semibold mb-2">💡 How to switch:</p>
          <ol className="text-xs text-blue-800 space-y-1 list-decimal list-inside">
            <li>Click one of the networks above</li>
            <li>Approve the network switch in your wallet</li>
            <li>Wait for the app to reconnect</li>
          </ol>
        </div>

        {/* Dismiss button (for testing) */}
        <button
          onClick={() => setShowWarning(false)}
          className="mt-4 w-full text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          Dismiss for now
        </button>
      </div>
    </div>
  )
}

// Inline network badge (for navbar)
export function NetworkBadge() {
  const chainId = useChainId()
  const isSupported = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES] !== '0x0000000000000000000000000000000000000000'
  const currentNetwork = SUPPORTED_CHAINS.find(n => n.chain.id === chainId)

  if (!currentNetwork) {
    return (
      <div className="px-3 py-1.5 bg-red-100 border-2 border-red-300 rounded-lg">
        <p className="text-xs font-bold text-red-800">⚠️ Unsupported Network</p>
      </div>
    )
  }

  return (
    <div className={`px-3 py-1.5 border-2 rounded-lg ${currentNetwork.color} ${!isSupported ? 'opacity-50' : ''}`}>
      <p className="text-xs font-bold flex items-center gap-1">
        <span>{currentNetwork.icon}</span>
        <span>{currentNetwork.label}</span>
      </p>
    </div>
  )
}

// Hook for network validation
export function useNetworkValidation() {
  const chainId = useChainId()
  const isSupported = CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES] !== '0x0000000000000000000000000000000000000000'

  return {
    isSupported,
    chainId,
    requiresSwitch: !isSupported,
  }
}