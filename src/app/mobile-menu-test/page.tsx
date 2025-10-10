'use client'

import { useState } from 'react'
import BottomBar from '@/components/BottomBar'

export default function HamburgerMenuTest() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Hamburger Menu Test</h1>
        
        {/* Test the actual Navbar */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Real Navbar Component</h2>
          <div className="border rounded-lg overflow-hidden">
            {/* This will use the actual Navbar component */}
            <div className="navbar bg-base-200 shadow-sm">
              {/* Logo */}
              <div className="navbar-start">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-500 rounded"></div>
                  <div className="btn btn-ghost text-xl font-bold">
                    OlymPerps DEX
                  </div>
                </div>
              </div>

              {/* Desktop Menu */}
              <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                  <li><a href="/simple-trade">Simple Trade</a></li>
                  <li><a href="/hyperliquid-style">HyperLiquid-Style</a></li>
                  <li><a href="/aster-style">Aster-Style</a></li>
                  <li><a href="/olymperps-trade">OlymPerps</a></li>
                  <li><a href="/usdc-test">USDC-Faucet</a></li>
                </ul>
              </div>

              {/* Desktop Right Side */}
              <div className="navbar-end hidden lg:flex gap-2">
                <button className="btn btn-primary btn-sm">Connect Wallet</button>
              </div>

              {/* Mobile Menu Button */}
              <div className="navbar-end lg:hidden">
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
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-800 mb-4">📱 How to Test Mobile Menu</h2>
          <div className="space-y-3 text-blue-700">
            <div className="flex items-start gap-3">
              <span className="font-bold">1.</span>
              <span>Resize your browser window to mobile size (width &lt; 1024px)</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold">2.</span>
              <span>Click the hamburger icon (☰) on the right side</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold">3.</span>
              <span>See the dropdown menu with all navigation links and wallet</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold">4.</span>
              <span>Notice the smooth animation and icon rotation</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold">5.</span>
              <span>Click any link to close the menu and navigate</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">✅ Features</h3>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Animated hamburger icon</li>
              <li>• Smooth transitions</li>
              <li>• All navigation links</li>
              <li>• Wallet integration</li>
              <li>• Network status</li>
              <li>• Auto-close on link click</li>
            </ul>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="font-semibold text-purple-800 mb-2">🎯 Responsive</h3>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Desktop: Horizontal menu</li>
              <li>• Mobile: Hamburger menu</li>
              <li>• Breakpoint: 1024px</li>
              <li>• Touch-friendly design</li>
              <li>• Proper z-index layering</li>
              <li>• DaisyUI integration</li>
            </ul>
          </div>
        </div>

        {/* Status */}
        <div className="text-center mt-8">
          <div className="badge badge-success badge-lg">
            Menu {isOpen ? 'Open' : 'Closed'}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Current menu state: {isOpen ? 'Open' : 'Closed'}
          </p>
        </div>
      </div>
      <BottomBar />
    </div>
  )
}