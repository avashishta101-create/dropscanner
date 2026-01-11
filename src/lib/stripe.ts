import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})

export const PRICING_PLANS = {
  starter: {
    name: 'Starter',
    price: 19,
    tokens: 50,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || '',
    features: [
      '50 product analyses per month',
      'Basic trend scoring',
      'Platform data integration',
      'Email support',
      'Export CSV reports'
    ]
  },
  growth: {
    name: 'Growth',
    price: 39,
    tokens: 150,
    priceId: process.env.STRIPE_GROWTH_PRICE_ID || '',
    features: [
      '150 product analyses per month',
      'Advanced analytics dashboard',
      'Competition insights',
      'Priority email support',
      'API access (beta)',
      'Custom price alerts'
    ]
  },
  pro: {
    name: 'Pro',
    price: 79,
    tokens: 500,
    priceId: process.env.STRIPE_PRO_PRICE_ID || '',
    features: [
      '500+ analyses per month',
      'Unlimited product browsing',
      'Real-time trend updates',
      'Dedicated account manager',
      'White-label export reports',
      'Team collaboration (5 seats)'
    ]
  },
}
