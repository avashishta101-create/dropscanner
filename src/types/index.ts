import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      tokens?: number
      subscriptionTier?: string | null
    } & DefaultSession['user']
  }
}

export interface Product {
  id: string
  externalId: string
  name: string
  platform: string
  price: number
  currency: string
  orders: number
  rating?: number | null
  reviews: number
  imageUrl: string
  productUrl: string
  category?: string | null
  supplier?: string | null
  trending?: string | null
  trendScore?: number | null
  lastScraped: Date
  createdAt: Date
  updatedAt: Date
}

export interface ProductWithRecommendation extends Product {
  recommendedPrice: number
  profitMargin: number
}

export interface SearchFilters {
  search: string
  platform: string
  category: string
  sort: string
}

export interface PaginationInfo {
  total: number
  page: number
  limit: number
  pages: number
}
