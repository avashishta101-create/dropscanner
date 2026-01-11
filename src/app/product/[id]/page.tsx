'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useParams, useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { ArrowLeft, Lock, CheckCircle, Eye, DollarSign, BarChart3, Package, Zap, ExternalLink } from 'lucide-react'
import { ProductWithRecommendation } from '@/types'

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const [product, setProduct] = useState<ProductWithRecommendation | null>(null)
  const [showStats, setShowStats] = useState(false)
  const [loading, setLoading] = useState(true)
  const [tokens, setTokens] = useState(0)

  useEffect(() => {
    if (params.id) {
      fetchProduct()
    }
    if (session) {
      fetchTokens()
    }
  }, [params.id, session])

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products/${params.id}`)
      const data = await res.json()
      setProduct(data)
    } catch (error) {
      console.error('Failed to fetch product:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTokens = async () => {
    try {
      const res = await fetch('/api/tokens/balance')
      const data = await res.json()
      setTokens(data.tokens)
    } catch (error) {
      console.error('Failed to fetch tokens:', error)
    }
  }

  const handleViewStats = async () => {
    if (!session) {
      alert('Please sign in to view detailed stats')
      return
    }

    if (tokens < 1) {
      router.push('/pricing')
      return
    }

    try {
      const res = await fetch('/api/tokens/use', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: params.id }),
      })

      const data = await res.json()
      if (data.success) {
        setShowStats(true)
        setTokens(data.remainingTokens)
      }
    } catch (error) {
      console.error('Failed to use token:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
            <div className="bg-white rounded-xl p-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="h-96 bg-gray-200 rounded" />
                <div className="space-y-4">
                  <div className="h-8 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-12 bg-gray-200 rounded w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <p className="text-xl text-gray-600">Product not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push('/')}
          className="mb-6 flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Products</span>
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            <div>
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full rounded-lg shadow-md"
              />
            </div>

            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-3">
                  {product.platform}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <p className="text-gray-600">{product.category}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline space-x-3 mb-4">
                  <span className="text-4xl font-bold text-indigo-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-gray-500">cost price</span>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-600 mb-1">Recommended Resale Price (2.5x)</p>
                  <p className="text-3xl font-bold text-green-700">
                    ${product.recommendedPrice.toFixed(2)}
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    Profit Margin: {product.profitMargin.toFixed(1)}%
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Total Orders</p>
                    <p className="text-xl font-bold text-gray-900">
                      {product.orders >= 1000 ? `${(product.orders / 1000).toFixed(1)}K` : product.orders}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Trending</p>
                    <p className="text-xl font-bold text-green-600">{product.trending || '+0%'}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span
                        key={i}
                        className={i <= (product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-gray-700">
                    {product.rating?.toFixed(1)}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({product.reviews >= 1000 ? `${(product.reviews / 1000).toFixed(1)}K` : product.reviews} reviews)
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-1">
                  Supplier: <span className="font-semibold text-gray-900">{product.supplier}</span>
                </p>
              </div>

              {!showStats ? (
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Lock className="w-6 h-6 text-indigo-600" />
                    <h3 className="text-xl font-bold text-gray-900">Unlock Full Analytics</h3>
                  </div>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center space-x-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>30-day trend analysis</span>
                    </li>
                    <li className="flex items-center space-x-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>Competition metrics</span>
                    </li>
                    <li className="flex items-center space-x-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>Search volume data</span>
                    </li>
                    <li className="flex items-center space-x-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>Social media engagement</span>
                    </li>
                  </ul>
                  <button
                    onClick={handleViewStats}
                    className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold shadow-md flex items-center justify-center space-x-2"
                  >
                    <Eye className="w-5 h-5" />
                    <span>View Stats - Use 1 Token</span>
                  </button>
                  {session && (
                    <p className="text-center text-sm text-gray-600 mt-3">
                      You have {tokens} tokens remaining
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 font-semibold">
                      ✓ Stats unlocked! 1 token used. {tokens} remaining.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Trend Score Breakdown</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700">Overall Score</span>
                        <span className="text-2xl font-bold text-indigo-600">
                          {product.trendScore || 0}/100
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${product.trendScore || 0}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <BarChart3 className="w-6 h-6 text-blue-600 mb-2" />
                      <p className="text-xs text-gray-600">Search Volume</p>
                      <p className="text-xl font-bold text-gray-900">24.5K/mo</p>
                      <p className="text-xs text-green-600">+18% vs last month</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <DollarSign className="w-6 h-6 text-purple-600 mb-2" />
                      <p className="text-xs text-gray-600">Est. Profit</p>
                      <p className="text-xl font-bold text-gray-900">
                        ${(product.recommendedPrice - product.price).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-600">Per unit sold</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <Package className="w-6 h-6 text-orange-600 mb-2" />
                      <p className="text-xs text-gray-600">Competition</p>
                      <p className="text-xl font-bold text-gray-900">Medium</p>
                      <p className="text-xs text-gray-600">127 active sellers</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <Zap className="w-6 h-6 text-green-600 mb-2" />
                      <p className="text-xs text-gray-600">Social Buzz</p>
                      <p className="text-xl font-bold text-gray-900">High</p>
                      <p className="text-xs text-green-600">3.2M TikTok views</p>
                    </div>
                  </div>

                  <a
                    href={product.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-semibold flex items-center justify-center space-x-2"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>View on {product.platform}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
