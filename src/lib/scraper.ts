import axios from 'axios'
import * as cheerio from 'cheerio'

export interface ScrapedProduct {
  externalId: string
  name: string
  platform: string
  price: number
  currency: string
  orders: number
  rating?: number
  reviews: number
  imageUrl: string
  productUrl: string
  category?: string
  supplier?: string
  trending?: string
  trendScore?: number
}

// Mock scraper for development - replace with real scraper when APIs are available
async function scrapeMockProducts(): Promise<ScrapedProduct[]> {
  const categories = ['Electronics', 'Home & Garden', 'Fashion', 'Sports', 'Beauty', 'Toys', 'Kitchen', 'Phone Accessories']
  const platforms = ['AliExpress', 'Temu']
  const productNames = [
    'Wireless Earbuds Pro',
    'LED Light Strips 5M',
    'Phone Ring Holder',
    'Portable Blender USB',
    'Smart Watch Band',
    'Magnetic Car Mount',
    'Bluetooth Speaker Mini',
    'USB-C Cable 3-Pack',
    'Silicone Phone Case',
    'Fitness Resistance Bands',
    'Makeup Brush Set',
    'Kitchen Knife Set',
    'Yoga Mat Premium',
    'Wall Phone Holder',
    'Laptop Stand Aluminum',
    'Desk Organizer',
    'Neck Pillow Travel',
    'Water Bottle Insulated',
    'Gaming Mouse Pad',
    'Screen Protector Glass',
    'Selfie Ring Light',
    'Cable Organizer Clips',
    'Door Draft Stopper',
    'Shower Caddy Rack'
  ]
  
  return Array.from({ length: 24 }, (_, i) => {
    const basePrice = Math.floor(Math.random() * 50) + 5
    return {
      externalId: `${platforms[i % 2].toLowerCase()}_${Date.now()}_${i}`,
      name: productNames[i] || `Trending Product ${i + 1}`,
      platform: platforms[i % 2],
      price: basePrice,
      currency: 'USD',
      orders: Math.floor(Math.random() * 50000) + 1000,
      rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
      reviews: Math.floor(Math.random() * 10000) + 100,
      imageUrl: `https://images.unsplash.com/photo-${1500000000000 + i * 100000}?w=400&h=400&fit=crop`,
      productUrl: `https://example.com/product/${i}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      supplier: `Supplier ${Math.floor(i / 3) + 1} Store`,
      trending: `+${Math.floor(Math.random() * 70) + 10}%`,
      trendScore: Math.floor(Math.random() * 40) + 60,
    }
  })
}

// Real AliExpress scraper (implement when ready)
async function scrapeAliExpress(): Promise<ScrapedProduct[]> {
  // TODO: Implement real scraper with Cheerio or Puppeteer
  // This is a placeholder for when you add the real scraping logic
  return []
}

// Real Temu scraper (implement when ready)
async function scrapeTemu(): Promise<ScrapedProduct[]> {
  // TODO: Implement real scraper
  return []
}

export async function scrapeProducts(): Promise<ScrapedProduct[]> {
  // Try real scrapers first, fallback to mock
  try {
    const [aliProducts, temuProducts] = await Promise.all([
      scrapeAliExpress(),
      scrapeTemu()
    ])
    
    const realProducts = [...aliProducts, ...temuProducts]
    
    if (realProducts.length > 0) {
      return realProducts
    }
  } catch (error) {
    console.error('Scraping error, using mock data:', error)
  }
  
  // Fallback to mock products for development
  return scrapeMockProducts()
}

export function calculateRecommendedPrice(costPrice: number): number {
  return parseFloat((costPrice * 2.5).toFixed(2))
}

export function calculateProfitMargin(costPrice: number, sellPrice: number): number {
  const profit = sellPrice - costPrice
  const margin = (profit / sellPrice) * 100
  return parseFloat(margin.toFixed(2))
}
