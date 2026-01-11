import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { calculateRecommendedPrice, calculateProfitMargin } from '@/lib/scraper'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
    })

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    const recommendedPrice = calculateRecommendedPrice(product.price)
    const profitMargin = calculateProfitMargin(product.price, recommendedPrice)

    return NextResponse.json({
      ...product,
      recommendedPrice,
      profitMargin,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}
