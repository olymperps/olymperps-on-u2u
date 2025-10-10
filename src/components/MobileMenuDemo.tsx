'use client'

import { useState } from 'react'

export default function MobileMenuDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Mobile Menu Demo</h1>
        
        {/* Mobile Menu Button */}
        <div className="flex justify-end mb-6">
          <div className="dropdown dropdown-end">
            <div 
              tabIndex={0} 
              role="button" 
              className="btn btn-ghost"
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg 
                className={`w-6 h-6 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
                />
              </svg>
            </div>
            <ul 
              tabIndex={0} 
              className={`menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-64 ${
                isOpen ? 'block' : 'hidden'
              }`}
            >
              {/* Navigation Links */}
              <li className="menu-title">
                <span>Navigation</span>
              </li>
              <li>
                <a href="/simple-trade" onClick={() => setIsOpen(false)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Simple Trade
                </a>
              </li>
              <li>
                <a href="/hyperliquid-style" onClick={() => setIsOpen(false)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  HyperLiquid-Style
                </a>
              </li>
              <li>
                <a href="/aster-style" onClick={() => setIsOpen(false)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                  </svg>
                  Aster-Style
                </a>
              </li>
              <li>
                <a href="/olymperps-trade" onClick={() => setIsOpen(false)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  OlymPerps
                </a>
              </li>
              <li>
                <a href="/usdc-test" onClick={() => setIsOpen(false)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  USDC-Faucet
                </a>
              </li>
              
              {/* Divider */}
              <div className="divider my-1"></div>
              
              {/* Wallet Section */}
              <li className="menu-title">
                <span>Wallet</span>
              </li>
              <li>
                <div className="px-3 py-2">
                  <button className="btn btn-primary btn-sm w-full">
                    Connect Wallet
                  </button>
                </div>
              </li>
              
              {/* Network Status */}
              <li>
                <div className="px-3 py-2">
                  <div className="text-xs text-gray-500">
                    U2U Testnet
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Demo Content */}
        <div className="space-y-4">
          <div className="alert alert-info">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="font-bold">Mobile Menu Features</h3>
              <div className="text-xs">
                • Hamburger icon with smooth animation<br/>
                • All navigation links with icons<br/>
                • Wallet connection section<br/>
                • Network status display<br/>
                • Responsive design
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Click the hamburger icon above to test the mobile menu!</p>
            <div className="badge badge-outline">
              Menu {isOpen ? 'Open' : 'Closed'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
