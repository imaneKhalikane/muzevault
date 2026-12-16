import type { Metadata } from 'next'
import './globals.css'
import AuthHashHandler from '@/components/AuthHashHandler'
import MetaPixel from '@/components/MetaPixel'

export const metadata: Metadata = {
  title: 'Clara — AI Creator Vault',
  description: 'Curated AI avatar prompts by Clara. Prompt like a director. Create like a visionary.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F5EFE3] text-[#0E1A14] antialiased">
        <AuthHashHandler />
        <MetaPixel />
        {children}
      </body>
    </html>
  )
}
