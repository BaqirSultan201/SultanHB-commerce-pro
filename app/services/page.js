'use client'
import PageShell from '@/components/site/PageShell'
import ServicesGrid from '@/components/site/ServicesGrid'
import { Reveal, SectionLabel } from '@/components/site/Section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <Reveal>
          <div className="max-w-3xl">
            <SectionLabel>Our Services</SectionLabel>
            <h1 className="mt-5 text-5xl sm:text-6xl font-extrabold leading-tight">
              <span className="text-white">Premium Ecommerce </span>
              <span className="text-gradient-gold">Services</span>
            </h1>
            <p className="mt-5 text-white/65 text-lg leading-relaxed">
              From marketplace setup and company formation to warehousing and automation — every service is designed to help you scale internationally with confidence.
            </p>
          </div>
        </Reveal>
        <div className="mt-14">
          <ServicesGrid />
        </div>
        <Reveal>
          <div className="mt-20 text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFC400] text-[#0B1120] font-bold">
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  )
}
