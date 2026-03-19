import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Vinance Recipes — ShipSwift for React/Next.js',
  description: '31 production-ready React/Next.js components delivered to your AI coding agent via MCP. Animations, charts, UI patterns, and full-stack modules — all copy-paste-ready.',
  metadataBase: new URL('https://vinance-recipes.vercel.app'),
  openGraph: {
    title: 'Vinance Recipes',
    description: '31 production-ready React/Next.js components for AI coding agents',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vinance Recipes',
    description: '31 production-ready React/Next.js components for AI coding agents',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
