// Orochi Oracle integration
export interface PriceData {
  symbol: string
  price: string
  timestamp: number
  source: string
}

export interface OracleResponse {
  success: boolean
  data: PriceData[]
  error?: string
}

class OrochiOracle {
  private apiUrl: string
  private apiKey: string

  constructor(apiUrl: string, apiKey: string) {
    this.apiUrl = apiUrl
    this.apiKey = apiKey
  }

  async getPrice(symbol: string): Promise<PriceData | null> {
    try {
      const response = await fetch(`${this.apiUrl}/api/v1/price/${symbol}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error fetching price from Orochi Oracle:', error)
      return null
    }
  }

  async getMultiplePrices(symbols: string[]): Promise<OracleResponse> {
    try {
      const response = await fetch(`${this.apiUrl}/api/v1/prices`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ symbols }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return {
        success: true,
        data: data.prices || [],
      }
    } catch (error) {
      console.error('Error fetching multiple prices from Orochi Oracle:', error)
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  }

  // Mock data for development when API is not available
  getMockPrice(symbol: string): PriceData {
    const mockPrices: Record<string, number> = {
      'BTCUSD': 45000,
      'ETHUSD': 3000,
      'U2UUSD': 0.1,
    }

    return {
      symbol,
      price: (mockPrices[symbol] || 100).toString(),
      timestamp: Date.now(),
      source: 'mock',
    }
  }
}

// Singleton instance
export const orochiOracle = new OrochiOracle(
  process.env.NEXT_PUBLIC_OROCHI_API_URL || 'https://oracle.orochi.network',
  process.env.NEXT_PUBLIC_OROCHI_API_KEY || ''
)

// React hook for price data
export function usePriceData(symbol: string) {
  const [priceData, setPriceData] = useState<PriceData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Try to get real price first, fallback to mock
        let price = await orochiOracle.getPrice(symbol)
        if (!price) {
          price = orochiOracle.getMockPrice(symbol)
        }
        
        setPriceData(price)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch price')
        // Fallback to mock data
        setPriceData(orochiOracle.getMockPrice(symbol))
      } finally {
        setLoading(false)
      }
    }

    fetchPrice()
    
    // Set up polling for real-time updates
    const interval = setInterval(fetchPrice, 30000) // Update every 30 seconds
    
    return () => clearInterval(interval)
  }, [symbol])

  return { priceData, loading, error }
}

// React hook for multiple prices
export function useMultiplePrices(symbols: string[]) {
  const [priceData, setPriceData] = useState<PriceData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await orochiOracle.getMultiplePrices(symbols)
        
        if (response.success) {
          setPriceData(response.data)
        } else {
          throw new Error(response.error || 'Failed to fetch prices')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch prices')
        // Fallback to mock data
        const mockData = symbols.map(symbol => orochiOracle.getMockPrice(symbol))
        setPriceData(mockData)
      } finally {
        setLoading(false)
      }
    }

    fetchPrices()
    
    // Set up polling for real-time updates
    const interval = setInterval(fetchPrices, 30000) // Update every 30 seconds
    
    return () => clearInterval(interval)
  }, [symbols])

  return { priceData, loading, error }
}

import { useState, useEffect } from 'react'
