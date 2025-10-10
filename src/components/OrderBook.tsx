'use client'

import { useState, useEffect } from 'react'

interface OrderBookEntry {
  price: string
  size: string
  total: string
}

interface OrderBookData {
  bids: OrderBookEntry[]
  asks: OrderBookEntry[]
}

// Mock order book data
const generateMockOrderBook = (): OrderBookData => {
  const basePrice = 45000
  const bids: OrderBookEntry[] = []
  const asks: OrderBookEntry[] = []
  
  // Generate bids (buy orders)
  for (let i = 0; i < 10; i++) {
    const price = basePrice - (i * 50)
    const size = (Math.random() * 10 + 1).toFixed(2)
    const total = (parseFloat(size) * (i + 1)).toFixed(2)
    
    bids.push({
      price: price.toString(),
      size,
      total,
    })
  }
  
  // Generate asks (sell orders)
  for (let i = 0; i < 10; i++) {
    const price = basePrice + ((i + 1) * 50)
    const size = (Math.random() * 10 + 1).toFixed(2)
    const total = (parseFloat(size) * (i + 1)).toFixed(2)
    
    asks.push({
      price: price.toString(),
      size,
      total,
    })
  }
  
  return { bids, asks }
}

export function OrderBook() {
  const [orderBook, setOrderBook] = useState<OrderBookData>({ bids: [], asks: [] })
  const [spread, setSpread] = useState('0')

  useEffect(() => {
    const mockData = generateMockOrderBook()
    setOrderBook(mockData)
    
    // Calculate spread
    if (mockData.asks.length > 0 && mockData.bids.length > 0) {
      const bestAsk = parseFloat(mockData.asks[0].price)
      const bestBid = parseFloat(mockData.bids[0].price)
      const spreadValue = ((bestAsk - bestBid) / bestBid * 100).toFixed(4)
      setSpread(spreadValue)
    }
    
    // Update order book every 5 seconds
    const interval = setInterval(() => {
      const newData = generateMockOrderBook()
      setOrderBook(newData)
      
      if (newData.asks.length > 0 && newData.bids.length > 0) {
        const bestAsk = parseFloat(newData.asks[0].price)
        const bestBid = parseFloat(newData.bids[0].price)
        const spreadValue = ((bestAsk - bestBid) / bestBid * 100).toFixed(4)
        setSpread(spreadValue)
      }
    }, 5000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <div className="flex justify-between items-center mb-4">
          <h2 className="card-title">Order Book</h2>
          <div className="text-sm text-base-content/60">
            Spread: {spread}%
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {/* Bids (Buy Orders) */}
          <div>
            <div className="text-sm font-semibold text-success mb-2">Bids</div>
            <div className="space-y-1">
              <div className="grid grid-cols-3 text-xs text-base-content/60 font-mono">
                <div>Price</div>
                <div>Size</div>
                <div>Total</div>
              </div>
              {orderBook.bids.map((bid, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 text-sm font-mono hover:bg-base-200 cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, rgba(34, 197, 94, 0.1) 0%, rgba(34, 197, 94, 0.1) ${(index / orderBook.bids.length) * 100}%, transparent ${(index / orderBook.bids.length) * 100}%)`
                  }}
                >
                  <div className="text-success">${parseFloat(bid.price).toLocaleString()}</div>
                  <div>{bid.size}</div>
                  <div>{bid.total}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Asks (Sell Orders) */}
          <div>
            <div className="text-sm font-semibold text-error mb-2">Asks</div>
            <div className="space-y-1">
              <div className="grid grid-cols-3 text-xs text-base-content/60 font-mono">
                <div>Price</div>
                <div>Size</div>
                <div>Total</div>
              </div>
              {orderBook.asks.map((ask, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 text-sm font-mono hover:bg-base-200 cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.1) ${(index / orderBook.asks.length) * 100}%, transparent ${(index / orderBook.asks.length) * 100}%)`
                  }}
                >
                  <div className="text-error">${parseFloat(ask.price).toLocaleString()}</div>
                  <div>{ask.size}</div>
                  <div>{ask.total}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
