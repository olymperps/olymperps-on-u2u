'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'

export function AsterYieldCollateral() {
  const { isConnected } = useAccount()
  const [selectedToken, setSelectedToken] = useState<'eth' | 'usdc' | 'usdt'>('eth')
  const [depositAmount, setDepositAmount] = useState('')
  const [withdrawAmount, setWithdrawAmount] = useState('')

  const yieldConfigs = {
    eth: { apy: 5.2, risk: 'Low', source: 'Liquid Staking' },
    usdc: { apy: 8.5, risk: 'Medium', source: 'Yield Farming' },
    usdt: { apy: 6.8, risk: 'Low', source: 'Lending Protocol' }
  }

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement yield-bearing collateral deposit
    console.log('Deposit to yield collateral:', {
      token: selectedToken,
      amount: depositAmount,
    })
  }

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    // TODO: Implement yield-bearing collateral withdrawal
    console.log('Withdraw from yield collateral:', {
      token: selectedToken,
      amount: withdrawAmount,
    })
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Yield-Bearing Collateral</h2>
        <p className="text-sm text-base-content/60">Maximize capital efficiency with yield-bearing assets</p>
        
        {/* Token Selection */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Collateral Token</span>
          </label>
          <div className="join w-full">
            <button
              type="button"
              className={`btn join-item flex-1 ${selectedToken === 'eth' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedToken('eth')}
            >
              ETH
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 ${selectedToken === 'usdc' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedToken('usdc')}
            >
              USDC
            </button>
            <button
              type="button"
              className={`btn join-item flex-1 ${selectedToken === 'usdt' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedToken('usdt')}
            >
              USDT
            </button>
          </div>
        </div>

        {/* Yield Info */}
        <div className="card bg-base-200 shadow-sm">
          <div className="card-body p-4">
            <h3 className="card-title text-sm">Yield Information</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>APY:</span>
                <span className="text-success font-bold">{yieldConfigs[selectedToken].apy}%</span>
              </div>
              <div className="flex justify-between">
                <span>Risk Level:</span>
                <span className={`font-bold ${
                  yieldConfigs[selectedToken].risk === 'Low' ? 'text-success' : 
                  yieldConfigs[selectedToken].risk === 'Medium' ? 'text-warning' : 'text-error'
                }`}>
                  {yieldConfigs[selectedToken].risk}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Source:</span>
                <span className="text-base-content/60">{yieldConfigs[selectedToken].source}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Deposit Form */}
        <form onSubmit={handleDeposit} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Deposit Amount</span>
            </label>
            <input
              type="number"
              placeholder="Enter amount"
              className="input input-bordered"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              required
            />
          </div>
          
          <button
            type="submit"
            className={`btn btn-success w-full ${!isConnected ? 'btn-disabled' : ''}`}
            disabled={!isConnected}
          >
            {isConnected ? `Deposit ${selectedToken.toUpperCase()}` : 'Connect Wallet'}
          </button>
        </form>

        {/* Withdraw Form */}
        <form onSubmit={handleWithdraw} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Withdraw Amount</span>
            </label>
            <input
              type="number"
              placeholder="Enter amount"
              className="input input-bordered"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              required
            />
          </div>
          
          <button
            type="submit"
            className={`btn btn-warning w-full ${!isConnected ? 'btn-disabled' : ''}`}
            disabled={!isConnected}
          >
            {isConnected ? `Withdraw ${selectedToken.toUpperCase()}` : 'Connect Wallet'}
          </button>
        </form>

        {/* Yield Benefits */}
        <div className="alert alert-success">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span className="text-xs">Earn yield on your collateral while trading</span>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Liquid staking tokens</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Interest-bearing stablecoins</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Yield farming integration</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="badge badge-success badge-sm">✓</div>
            <span>Capital efficiency</span>
          </div>
        </div>
      </div>
    </div>
  )
}
