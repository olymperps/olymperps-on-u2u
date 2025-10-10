'use client'

import { useState, useEffect } from 'react'

export default function ResponsiveTest() {
  const [screenSize, setScreenSize] = useState('')
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth
      if (width < 640) {
        setScreenSize('Mobile (< 640px)')
        setIsMobile(true)
      } else if (width < 768) {
        setScreenSize('Small Tablet (640px - 768px)')
        setIsMobile(false)
      } else if (width < 1024) {
        setScreenSize('Tablet (768px - 1024px)')
        setIsMobile(false)
      } else if (width < 1280) {
        setScreenSize('Desktop (1024px - 1280px)')
        setIsMobile(false)
      } else {
        setScreenSize('Large Desktop (> 1280px)')
        setIsMobile(false)
      }
    }

    updateScreenSize()
    window.addEventListener('resize', updateScreenSize)
    return () => window.removeEventListener('resize', updateScreenSize)
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">
            📱 Responsive Design Test
          </h1>
          
          {/* Screen Size Indicator */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <h2 className="text-lg font-semibold text-blue-800 mb-2">Current Screen Size</h2>
            <div className="text-blue-700">
              <p className="text-sm md:text-base">{screenSize}</p>
              <p className="text-xs md:text-sm mt-1">
                Width: {typeof window !== 'undefined' ? window.innerWidth : 0}px
              </p>
            </div>
          </div>

          {/* Responsive Grid Test */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Grid Layout Test</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-green-800 font-semibold">Card 1</div>
                <div className="text-green-600 text-sm">Mobile: 1 col</div>
                <div className="text-green-600 text-sm">Desktop: 4 cols</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-blue-800 font-semibold">Card 2</div>
                <div className="text-blue-600 text-sm">Responsive</div>
                <div className="text-blue-600 text-sm">Grid Layout</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <div className="text-purple-800 font-semibold">Card 3</div>
                <div className="text-purple-600 text-sm">Auto</div>
                <div className="text-purple-600 text-sm">Adjustment</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <div className="text-orange-800 font-semibold">Card 4</div>
                <div className="text-orange-600 text-sm">Flexible</div>
                <div className="text-orange-600 text-sm">Design</div>
              </div>
            </div>
          </div>

          {/* Typography Test */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Typography Test</h2>
            <div className="space-y-4">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
                Responsive Heading 1
              </h1>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800">
                Responsive Heading 2
              </h2>
              <h3 className="text-lg md:text-xl lg:text-2xl font-medium text-gray-700">
                Responsive Heading 3
              </h3>
              <p className="text-sm md:text-base lg:text-lg text-gray-600">
                This is responsive paragraph text that adjusts based on screen size. 
                On mobile devices, it uses smaller text sizes, while on desktop it uses larger, more readable sizes.
              </p>
            </div>
          </div>

          {/* Button Test */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Button Test</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn btn-primary w-full sm:w-auto">
                Primary Button
              </button>
              <button className="btn btn-outline w-full sm:w-auto">
                Outline Button
              </button>
              <button className="btn btn-accent w-full sm:w-auto">
                Accent Button
              </button>
            </div>
          </div>

          {/* Form Test */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Form Test</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input 
                  type="email" 
                  className="input input-bordered w-full" 
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input 
                  type="password" 
                  className="input input-bordered w-full" 
                  placeholder="Enter your password"
                />
              </div>
            </div>
          </div>

          {/* Mobile Specific Test */}
          {isMobile && (
            <div className="bg-yellow-50 rounded-lg p-4 mb-8">
              <h2 className="text-lg font-semibold text-yellow-800 mb-2">📱 Mobile Optimizations</h2>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• Touch-friendly button sizes</li>
                <li>• Optimized spacing for thumbs</li>
                <li>• Single column layouts</li>
                <li>• Readable text sizes</li>
                <li>• Hamburger menu navigation</li>
              </ul>
            </div>
          )}

          {/* Desktop Specific Test */}
          {!isMobile && (
            <div className="bg-green-50 rounded-lg p-4 mb-8">
              <h2 className="text-lg font-semibold text-green-800 mb-2">🖥️ Desktop Optimizations</h2>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• Multi-column layouts</li>
                <li>• Hover effects on interactive elements</li>
                <li>• Larger text sizes for readability</li>
                <li>• Horizontal navigation menus</li>
                <li>• Sidebar layouts</li>
              </ul>
            </div>
          )}

          {/* Navigation Test */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Navigation Test</h2>
            <div className="flex flex-col sm:flex-row gap-2">
              <a href="/" className="btn btn-ghost w-full sm:w-auto">Home</a>
              <a href="/simple-trade" className="btn btn-ghost w-full sm:w-auto">Simple Trade</a>
              <a href="/hyperliquid-style" className="btn btn-ghost w-full sm:w-auto">HyperLiquid</a>
              <a href="/usdc-test" className="btn btn-ghost w-full sm:w-auto">USDC Test</a>
            </div>
          </div>

          {/* Footer Test */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Footer Test</h2>
            <p className="text-gray-600 text-sm">
              This footer should be responsive and look good on all screen sizes.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
