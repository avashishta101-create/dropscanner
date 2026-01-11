import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q') || ''
  const platform = searchParams.get('platform')
  const category = searchParams.get('category')
  const sortBy = searchParams.get('sort') || 'trendScore'
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '24')

  try {
    const where: any = {}

    if (query) {
      where.name = {
        contains: query,
        mode: 'insensitive',
      }
    }

    if (platform && platform !== 'all') {
      where.platform = platform
    }

    if (category && category !== 'all') {
      where.category = category
    }

    const orderBy: any = {}
    switch (sortBy) {
      case 'price-low':
        orderBy.price = 'asc'
        break
      case 'price-high':
        orderBy.price = 'desc'
        break
      case 'orders':
        orderBy.orders = 'desc'
        break
      case 'trending':
      default:
        orderBy.trendScore = 'desc'
        break
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where }),
    ])

    return NextResponse.json({
      products,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}
