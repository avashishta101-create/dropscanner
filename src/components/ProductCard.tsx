'use client'

import Link from 'next/link'
import { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden group">
        <div className="relative overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
          />
          <div className="absolute top-3 right-3">
            <div
              className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                (product.trendScore || 0) > 85
                  ? 'bg-green-500'
                  : (product.trendScore || 0) > 75
                  ? 'bg-yellow-500'
                  : 'bg-orange-500'
              }`}
            >
              {product.trending || '+0%'} 🔥
            </div>
          </div>
          <div className="absolute top-3 left-3">
            <div className="px-3 py-1 rounded-full text-xs font-semibold bg-white bg-opacity-90">
              {product.platform}
            </div>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 h-14">
            {product.name}
          </h3>

          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold text-indigo-600">
              ${product.price.toFixed(2)}
            </span>
            <div className="text-right">
              <p className="text-xs text-gray-500">Orders</p>
              <p className="text-sm font-semibold text-gray-900">
                {product.orders >= 1000
                  ? `${(product.orders / 1000).toFixed(1)}K`
                  : product.orders}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t">
            <div className="flex items-center space-x-1">
              <span className="text-yellow-400">★</span>
              <span className="text-sm font-semibold text-gray-700">
                {product.rating?.toFixed(1) || 'N/A'}
              </span>
              <span className="text-xs text-gray-500">
                ({product.reviews >= 1000
                  ? `${(product.reviews / 1000).toFixed(1)}K`
                  : product.reviews})
              </span>
            </div>
            <span className="text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
