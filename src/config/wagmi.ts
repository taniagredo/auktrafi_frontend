import { http, createConfig } from 'wagmi'
import { mainnet, arbitrum, sepolia, arbitrumSepolia } from 'wagmi/chains'

const ALCHEMY_KEY = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || 'demo'

export const config = createConfig({
  chains: [mainnet, arbitrum, sepolia, arbitrumSepolia],
  transports: {
    [mainnet.id]: http(`https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_KEY}`),
    [arbitrum.id]: http(`https://arb-mainnet.g.alchemy.com/v2/${ALCHEMY_KEY}`),
    [sepolia.id]: http(`https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_KEY}`),
    [arbitrumSepolia.id]: http(`https://arb-sepolia.g.alchemy.com/v2/${ALCHEMY_KEY}`),
  },
})

export const CONTRACT_ADDRESSES = {
  [sepolia.id]: '0x2B7399bce5fCa0715d98D0aD3FD4661AA261fD6E',
  [arbitrumSepolia.id]: '0x3d948AEE9A3eC7760e05A09797691079dE6B4E59',
  [mainnet.id]: '0x0000000000000000000000000000000000000000',
  [arbitrum.id]: '0x0000000000000000000000000000000000000000',
} as const

export const PYUSD_ADDRESSES = {
  [sepolia.id]: '0xCaC524BcA292aaade2DF8A05cC58F0a65B1B3bB9',
  [arbitrumSepolia.id]: '0x637A1259C6afd7E3AdF63993cA7E58BB438aB1B1',
  [mainnet.id]: '0x6c3ea9036406852006290770BEdFcAbA0e23A0e8',
  [arbitrum.id]: '0x0000000000000000000000000000000000000000',
} as const

export const VAULT_IMPLEMENTATION_ADDRESSES = {
  [sepolia.id]: '0x847Fc56F9B339db4f977e3cC553f2159A3018F99',
  [arbitrumSepolia.id]: '0x6BB856e23f60CeBda2360ba9E1559249535b98f0',
  [mainnet.id]: '0x0000000000000000000000000000000000000000',
  [arbitrum.id]: '0x0000000000000000000000000000000000000000',
} as const

export const dateToTimestamp = (date: Date): number => {
  const d = new Date(date)
  d.setUTCHours(0, 0, 0, 0)
  return Math.floor(d.getTime() / 1000)
}

export const timestampToDate = (timestamp: number): Date => {
  return new Date(timestamp * 1000)
}

export const getStartOfDay = (date: Date): Date => {
  const d = new Date(date)
  d.setUTCHours(0, 0, 0, 0)
  return d
}