'use client'

import { WalletConnect } from '@/components/WalletConnect'
import { NetworkStatus } from '@/components/NetworkStatus'
import Link from 'next/link'
import { useState } from 'react'

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="navbar bg-base-200 shadow-sm">
      {/* Logo */}
      <div className="navbar-start">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="OlymPerps" className="w-8 h-8" />
          <Link href="/" className="btn btn-ghost text-xl font-bold">
            OlymPerps DEX
          </Link>
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link href="/simple-trade">Simple Trade</Link></li>
          <li><Link href="/hyperliquid-style">HyperLiquid-Style</Link></li>
          <li><Link href="/aster-style">Aster-Style</Link></li>
          <li><Link href="/olymperps-trade">OlymPerps</Link></li>
          <li><Link href="/usdc-test">USDC-Faucet</Link></li>
        </ul>
      </div>

      {/* Desktop Right Side - Network Status & Wallet */}
      <div className="navbar-end hidden lg:flex gap-2">
        {/*<NetworkStatus />*/}
        <WalletConnect />
      </div>

      {/* Mobile Menu Button */}
      <div className="navbar-end lg:hidden">
        <div className="dropdown dropdown-end">
          <div 
            tabIndex={0} 
            role="button" 
            className="btn btn-ghost"
            onClick={toggleMobileMenu}
          >
            <svg 
              className={`w-6 h-6 transition-transform duration-200 ${isMobileMenuOpen ? 'rotate-90' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
              />
            </svg>
          </div>
          <ul 
            tabIndex={0} 
            className={`menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-64 ${
              isMobileMenuOpen ? 'block' : 'hidden'
            }`}
          >
            {/* Navigation Links */}
            <li className="menu-title">
              <span>Navigation</span>
            </li>
            <li>
              <Link href="/simple-trade" onClick={closeMobileMenu}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Simple Trade
              </Link>
            </li>
            <li>
              <Link href="/hyperliquid-style" onClick={closeMobileMenu}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                HyperLiquid-Style
              </Link>
            </li>
            <li>
              <Link href="/aster-style" onClick={closeMobileMenu}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                </svg>
                Aster-Style
              </Link>
            </li>
            <li>
              <Link href="/olymperps-trade" onClick={closeMobileMenu}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                OlymPerps
              </Link>
            </li>
            <li>
              <Link href="/usdc-test" onClick={closeMobileMenu}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                USDC-Faucet
              </Link>
            </li>
            
            {/* Divider */}
            <div className="divider my-1"></div>
            
            {/* Wallet Section */}
            <li className="menu-title">
              <span>Wallet</span>
            </li>
            <li>
              <div className="px-3 py-2">
                <WalletConnect />
              </div>
            </li>
            
            {/* Network Status */}
            <li>
              <div className="px-3 py-2">
                {/*<NetworkStatus />*/}
                <div className="text-xs text-gray-500">
                  U2U Testnet
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
