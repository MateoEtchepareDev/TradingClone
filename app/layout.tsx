import type { Metadata } from 'next'

import './globals.css'

export const metadata: Metadata = {
  title: 'Trading Dashboard',
  description: 'Real-time crypto trading dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="dark-theme">
        {children}
      </body>
    </html>
  )
}