'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Linkedin, ArrowUpRight, Sparkles } from 'lucide-react'
import { Reveal, SectionLabel } from './Section'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/baqir-sultan-025715300'
const FOUNDER_PHOTO = 'https://customer-assets.emergentagent.com/job_hb-commerce-pro/artifacts/gh0dp7ch_3805cfea-5fdf-43ab-8558-440de90412a0.jpg'

export default function ConnectSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-12">
            <SectionLabel>Connect</SectionLabel>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold leading-tight">
              <span className="text-white">Connect With </span>
              <span className="text-gradient-gold">Sultan HB Solutions</span>
            </h2>
            <p className="mt-5 text-white/65 max-w-2xl mx-auto">Follow us on LinkedIn for professional ecommerce insights, growth strategies and global business updates.</p>
          </div>
        </Reveal>

        <Reveal>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="group relative block max-w-3xl mx-auto rounded-3xl overflow-hidden"
          >
            <div className="relative glass-strong rounded-3xl p-8 md:p-10 transition-all duration-500 group-hover:-translate-y-1" style={{ boxShadow: '0 30px 80px -30px rgba(10,102,194,0.5)' }}>
              <div className="absolute -top-32 -right-24 w-80 h-80 rounded-full bg-[#0a66c2]/25 blur-3xl group-hover:bg-[#0a66c2]/40 transition-all duration-700" />
              <div className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#FFD700]/15 blur-3xl" />
              <div className="relative flex flex-col md:flex-row items-center gap-8">
                {/* Founder avatar */}
                <div className="relative shrink-0">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-2 rounded-full border border-dashed border-[#FFD700]/40"
                  />
                  <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-[#FFD700] via-[#FFC400] to-[#B8860B] p-[3px] glow-gold">
                    <div className="w-full h-full rounded-full overflow-hidden relative bg-[#0B1120]">
                      <Image src={FOUNDER_PHOTO} alt="Baqir Sultan" fill className="object-cover" sizes="144px" priority />
                      <span className="absolute inset-0 bg-gradient-to-tr from-[#0B1120]/30 via-transparent to-transparent" />
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-[#0a66c2] border-4 border-[#0B1120] flex items-center justify-center shadow-lg">
                    <Linkedin className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a66c2]/15 border border-[#0a66c2]/30 text-[11px] font-semibold tracking-[0.18em] text-[#7CB7FF] uppercase">
                    <Sparkles className="w-3 h-3" />
                    Founder · LinkedIn
                  </div>
                  <h3 className="mt-3 text-2xl md:text-3xl font-bold text-white">Baqir Sultan</h3>
                  <p className="text-[#FFD700]/90 text-sm font-medium">Founder &amp; CEO, Sultan HB Solutions</p>
                  <p className="mt-3 text-white/65 leading-relaxed text-[15px]">Premium ecommerce strategist helping global entrepreneurs scale on Amazon, eBay, Walmart and beyond. Follow for international ecommerce insights, automation playbooks and growth frameworks.</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3 justify-center md:justify-start">
                    <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0a66c2] text-white font-semibold text-sm group-hover:bg-[#0d7ae1] transition-colors">
                      <Linkedin className="w-4 h-4" />
                      Follow on LinkedIn
                      <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                    </span>
                    <span className="text-xs text-white/50">Opens in new tab</span>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
