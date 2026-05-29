'use client'
import { motion } from 'framer-motion'
import { ShoppingCart, Store, ShoppingBag, Building2, Landmark, Warehouse, Package, Bot, BarChart3, ShieldCheck, Users, CreditCard, Headphones, Search, Sparkles } from 'lucide-react'
import Link from 'next/link'

export const services = [
  { icon: ShoppingCart, title: 'Amazon Seller Services', desc: 'Professional Amazon solutions for global ecommerce sellers — account setup, optimization, and full management.', tag: 'Most Popular' },
  { icon: Store, title: 'eBay Seller Accounts', desc: 'Verified, secure eBay account creation with international approval and full compliance support.' },
  { icon: ShoppingBag, title: 'Walmart Seller Setup', desc: 'Complete Walmart marketplace onboarding with category approval and listing optimization.' },
  { icon: Building2, title: 'UK LTD Formation', desc: 'Fast and professional UK Limited company registration with bank assistance and compliance.', tag: 'UK' },
  { icon: Landmark, title: 'USA LLC Formation', desc: 'Reliable USA LLC formation for ecommerce businesses — EIN, registered agent, and bank support.', tag: 'USA' },
  { icon: Warehouse, title: 'Warehousing Services', desc: 'Premium UK & USA warehousing with prep, FBA forwarding, and global logistics support.' },
  { icon: Package, title: 'Product Sourcing', desc: 'Reliable sourcing of winning products with verified suppliers, QC, and shipping coordination.' },
  { icon: Bot, title: 'Ecommerce Automation', desc: 'Automate and scale ecommerce operations with proven processes and management systems.', tag: 'AI Driven' },
  { icon: BarChart3, title: 'Store Management', desc: 'Full professional management for ecommerce stores — daily operations, growth, and optimization.' },
  { icon: ShieldCheck, title: 'Verification Services', desc: 'Secure account verification assistance for major ecommerce platforms worldwide.' },
  { icon: Users, title: 'Business Consultation', desc: 'Premium 1-on-1 consultation to build, scale, and structure your ecommerce business globally.' },
  { icon: Headphones, title: 'Virtual Assistance', desc: 'Dedicated trained VAs for listings, customer service, PPC, and daily store operations.' },
  { icon: CreditCard, title: 'Payment Solutions', desc: 'International payment processing and ecommerce payment gateway setup for global sellers.' },
  { icon: Search, title: 'Product Hunting', desc: 'Data-driven product research to find profitable winning products for Amazon, eBay & Walmart.' },
  { icon: Sparkles, title: 'Account Creation', desc: 'Premium ecommerce account creation services with full setup and approval guarantee.' },
]

export default function ServicesGrid({ limit }) {
  const list = limit ? services.slice(0, limit) : services
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
      {list.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: i * 0.04 }}
          className="group relative"
        >
          <div className="relative h-full rounded-2xl glass gradient-border-card p-6 transition-all duration-500 hover:translate-y-[-4px] hover:shadow-2xl">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FFD700]/0 via-transparent to-[#1E3A8A]/0 group-hover:from-[#FFD700]/10 group-hover:to-[#1E3A8A]/20 transition-all duration-500 pointer-events-none" />
            <div className="relative flex items-start justify-between mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0B1120] border border-[#FFD700]/30 flex items-center justify-center group-hover:from-[#FFD700] group-hover:to-[#B8860B] group-hover:border-[#FFD700] transition-all duration-500">
                <s.icon className="w-6 h-6 text-[#FFD700] group-hover:text-[#0B1120] transition-colors" />
              </div>
              {s.tag && (
                <span className="text-[10px] tracking-wider font-bold px-2.5 py-1 rounded-full bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30">{s.tag}</span>
              )}
            </div>
            <h3 className="relative text-lg font-semibold text-white mb-2">{s.title}</h3>
            <p className="relative text-sm text-white/65 leading-relaxed mb-5">{s.desc}</p>
            <Link href="/contact" className="relative inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FFD700] group-hover:gap-2.5 transition-all">
              Get Started
              <span aria-hidden>→</span>
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
