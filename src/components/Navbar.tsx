'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import Link from 'next/link'
import { TrendingUp, Coins } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const { data: session } = useSession()
  const [tokens, setTokens] = useState<number>(0)

  useEffect(() => {
    if (session) {
      fetch('/api/tokens/balance')
        .then(res => res.json())
        .then(data => setTokens(data.tokens))
    }
  }, [session])

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-indigo-600" />
            <span className="text-2xl font-bold text-gray-900">TrendPulse</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            {session && (
              <div className="flex items-center space-x-2 px-4 py-2 bg-indigo-50 rounded-lg border border-indigo-200">
                <Coins className="w-5 h-5 text-indigo-600" />
                <span className="font-semibold text-indigo-900">{tokens} tokens</span>
              </div>
            )}
            
            <Link
              href="/"
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            >
              Discover
            </Link>
            
            <Link
              href="/pricing"
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            >
              Pricing
            </Link>
            
            <Link
              href="/legal"
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            >
              Legal
            </Link>
            
            {session ? (
              <button
                onClick={() => signOut()}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-semibold"
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => signIn()}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold shadow-sm"
              >
                Sign In - Get 5 Free Tokens
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
