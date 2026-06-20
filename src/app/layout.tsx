import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Umurzoq Topqonbayev — Creative Developer',
  description: 'Full Stack Developer & UI/UX Designer | Building digital experiences that push boundaries of design and technology.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-space-900 text-slate-200 font-body antialiased">
        {children}
      </body>
    </html>
  )
}
