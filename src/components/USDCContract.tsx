'use client'

import { useState } from 'react'
import { useUSDC, useUSDCFaucet } from '@/hooks/useUSDC'
import { useAccount } from 'wagmi'

export default function USDCContract() {
  const { address, isConnected } = useAccount()
  const usdc = useUSDC()
  const { faucet } = useUSDCFaucet()
  const [faucetAmount, setFaucetAmount] = useState('100')
  const [transferTo, setTransferTo] = useState('')
  const [transferAmount, setTransferAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleFaucet = async () => {
    if (!faucetAmount) return
    setIsLoading(true)
    try {
      await faucet(parseFloat(faucetAmount))
      alert(`Successfully minted ${faucetAmount} USDC!`)
    } catch (error) {
      console.error('Faucet failed:', error)
      alert('Faucet failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleTransfer = async () => {
    if (!transferTo || !transferAmount) return
    setIsLoading(true)
    try {
      await usdc.transfer(transferTo, parseFloat(transferAmount))
      alert(`Successfully transferred ${transferAmount} USDC to ${transferTo}!`)
    } catch (error) {
      console.error('Transfer failed:', error)
      alert('Transfer failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Not Connected</h2>
          <p className="text-red-600 text-sm md:text-base">Please connect your wallet to interact with the USDC contract.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">USDC Contract Interface</h1>
        
        {/* Contract Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-blue-50 rounded-lg p-3 md:p-4">
            <h2 className="text-lg font-semibold text-blue-800 mb-3">Contract Information</h2>
            <div className="space-y-2 text-xs md:text-sm">
              <p><span className="font-medium">Name:</span> {usdc.name || 'Loading...'}</p>
              <p><span className="font-medium">Symbol:</span> {usdc.symbol || 'Loading...'}</p>
              <p><span className="font-medium">Decimals:</span> {usdc.decimals?.toString() || 'Loading...'}</p>
              <p><span className="font-medium">Total Supply:</span> {usdc.formatTotalSupply(usdc.totalSupply)} {usdc.symbol}</p>
              <p><span className="font-medium">Owner:</span> {usdc.owner || 'Loading...'}</p>
              <p><span className="font-medium">Address:</span> {usdc.address}</p>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-3 md:p-4">
            <h2 className="text-lg font-semibold text-green-800 mb-3">Your Balance</h2>
            <div className="text-xl md:text-2xl font-bold text-green-600">
              {usdc.formattedBalance} {usdc.symbol}
            </div>
            <button
              onClick={() => usdc.refetchBalance()}
              className="mt-2 px-3 py-1 bg-green-600 text-white rounded text-xs md:text-sm hover:bg-green-700"
            >
              Refresh Balance
            </button>
          </div>
        </div>

        {/* Faucet Section */}
        <div className="bg-yellow-50 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-yellow-800 mb-4">🪙 Faucet (Get Test USDC)</h2>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount to mint (USDC)
              </label>
              <input
                type="number"
                value={faucetAmount}
                onChange={(e) => setFaucetAmount(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="100"
              />
            </div>
            <button
              onClick={handleFaucet}
              disabled={isLoading || !faucetAmount}
              className="px-6 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Minting...' : 'Mint USDC'}
            </button>
          </div>
          <p className="text-sm text-yellow-700 mt-2">
            Anyone can use the faucet to get test USDC tokens for testing purposes.
          </p>
        </div>

        {/* Transfer Section */}
        <div className="bg-purple-50 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-purple-800 mb-4">💸 Transfer USDC</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Address
              </label>
              <input
                type="text"
                value={transferTo}
                onChange={(e) => setTransferTo(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="0x..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (USDC)
              </label>
              <input
                type="number"
                value={transferAmount}
                onChange={(e) => setTransferAmount(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="10"
              />
            </div>
          </div>
          <button
            onClick={handleTransfer}
            disabled={isLoading || !transferTo || !transferAmount}
            className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Transferring...' : 'Transfer USDC'}
          </button>
        </div>

        {/* Contract Functions */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">🔧 Available Functions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-gray-700 mb-2">Read Functions</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• balanceOf(address) - Get balance</li>
                <li>• name() - Contract name</li>
                <li>• symbol() - Token symbol</li>
                <li>• decimals() - Token decimals</li>
                <li>• totalSupply() - Total supply</li>
                <li>• owner() - Contract owner</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-2">Write Functions</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• faucet(amount) - Mint tokens</li>
                <li>• transfer(to, amount) - Transfer tokens</li>
                <li>• approve(spender, amount) - Approve spending</li>
                <li>• mint(to, amount) - Owner only mint</li>
                <li>• transferOwnership(newOwner) - Transfer ownership</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Explorer Link */}
        <div className="mt-6 text-center">
          <a
            href={`https://testnet.u2uscan.xyz/address/${usdc.address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            View Contract on Explorer
          </a>
        </div>
      </div>
    </div>
  )
}
