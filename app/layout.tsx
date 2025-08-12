import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import CosmicBadge from '@/components/CosmicBadge'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Twitch Clone - Live Streaming Platform',
  description: 'A comprehensive live streaming platform built with Next.js and Cosmic CMS',
  keywords: ['streaming', 'twitch', 'games', 'esports', 'live', 'content'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Access environment variable on server side
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string
  
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="min-h-screen bg-twitch-dark">
          <Header />
          <div className="flex">
            <Sidebar className="hidden lg:block" />
            <main className="flex-1 lg:ml-0">
              {children}
            </main>
          </div>
        </div>
        
        {/* Pass bucket slug as prop to client component */}
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}