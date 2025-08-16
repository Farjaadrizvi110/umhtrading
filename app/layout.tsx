import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'UMH Trading - Wholesale Solutions',
  description: 'Your trusted partner for wholesale furniture, bedding, catering accessories, home decor, and industrial equipment.',
  keywords: 'wholesale, furniture, bedding, catering, home accessories, industrial equipment, UMH Trading',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}