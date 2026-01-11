import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { productId } = await request.json()

  try {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user || user.tokens < 1) {
      return NextResponse.json(
        { error: 'Insufficient tokens' },
        { status: 400 }
      )
    }

    // Deduct token and log usage
    const [updatedUser] = await Promise.all([
      prisma.user.update({
        where: { id: user.id },
        data: { tokens: user.tokens - 1 },
      }),
      prisma.tokenUsage.create({
        data: {
          userId: user.id,
          productId,
          tokensUsed: 1,
        },
      }),
    ])

    return NextResponse.json({
      success: true,
      remainingTokens: updatedUser.tokens,
    })
  } catch (error) {
    console.error('Token usage error:', error)
    return NextResponse.json(
      { error: 'Failed to use token' },
      { status: 500 }
    )
  }
}
