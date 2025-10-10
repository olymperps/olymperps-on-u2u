'use client'

import { usePriceData } from '@/lib/orochi'
import { TrendingUp } from 'lucide-react'

interface PriceDisplayProps {
  symbol: string
  showChange?: boolean
  className?: string
}

export function PriceDisplay({ symbol, showChange = false, className = '' }: PriceDisplayProps) {
  const { priceData, loading, error } = usePriceData(symbol)

  if (loading) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="h-6 bg-base-300 rounded w-24"></div>
      </div>
    )
  }

  if (error || !priceData) {
    return (
      <div className={`text-error ${className}`}>
        Error loading price
      </div>
    )
  }

  const price = parseFloat(priceData.price)
  const formattedPrice = price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  })

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="font-mono text-lg font-bold">
        ${formattedPrice}
      </span>
      {showChange && (
        <div className="flex items-center gap-1 text-sm">
          <TrendingUp className="w-4 h-4 text-success" />
          <span className="text-success">+2.5%</span>
        </div>
      )}
    </div>
  )
}
