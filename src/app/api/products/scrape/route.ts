import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { scrapeProducts } from '@/lib/scraper'

export async function POST() {
  try {
    const scrapedProducts = await scrapeProducts()
    
    // Upsert products into database
    const savedProducts = await Promise.all(
      scrapedProducts.map(product =>
        prisma.product.upsert({
          where: { externalId: product.externalId },
          update: {
            ...product,
            lastScraped: new Date(),
          },
          create: product,
        })
      )
    )

    return NextResponse.json({
      success: true,
      count: savedProducts.length,
    })
  } catch (error) {
    console.error('Scrape error:', error)
    return NextResponse.json(
      { error: 'Scraping failed' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // Check if products are stale (older than 1 hour)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
    const recentProducts = await prisma.product.count({
      where: {
        lastScraped: {
          gte: oneHourAgo,
        },
      },
    })

    if (recentProducts < 10) {
      // Trigger scrape if not enough fresh products
      const scrapedProducts = await scrapeProducts()
      await Promise.all(
        scrapedProducts.map(product =>
          prisma.product.upsert({
            where: { externalId: product.externalId },
            update: { ...product, lastScraped: new Date() },
            create: product,
          })
        )
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to check products' },
      { status: 500 }
    )
  }
}
