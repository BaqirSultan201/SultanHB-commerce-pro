import './globals.css'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  title: 'Sultan HB Solutions | Premium Ecommerce Solutions Worldwide',
  description: 'Professional Amazon, eBay, Walmart, UK LTD, USA LLC, warehousing, automation, and ecommerce business solutions trusted worldwide.',
  keywords: 'Ecommerce Solutions, Amazon Seller Services, eBay Accounts, Walmart Seller Setup, UK LTD Formation, USA LLC Formation, Ecommerce Automation, Ecommerce Warehousing, Product Sourcing, International Ecommerce Agency',
  openGraph: {
    title: 'Sultan HB Solutions | Premium Ecommerce Solutions Worldwide',
    description: 'Scale your ecommerce business globally with premium Amazon, eBay, Walmart, UK LTD & USA LLC solutions.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <Toaster theme="dark" position="top-right" richColors />
      </body>
    </html>
  )
}
