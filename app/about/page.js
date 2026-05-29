'use client'
import PageShell from '@/components/site/PageShell'
import { Reveal, SectionLabel } from '@/components/site/Section'
import Image from 'next/image'
import Link from 'next/link'
import { Target, Eye, Globe2, Sparkles, ShieldCheck, TrendingUp, Linkedin, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/baqir-sultan-025715300'
const FOUNDER_PHOTO = 'https://customer-assets.emergentagent.com/job_hb-commerce-pro/artifacts/gh0dp7ch_3805cfea-5fdf-43ab-8558-440de90412a0.jpg'

const values = [
  { icon: Target, t: 'Mission', d: 'Helping businesses scale globally through premium ecommerce solutions and international business services.' },
  { icon: Eye, t: 'Vision', d: 'To become a globally trusted ecommerce solutions company empowering online entrepreneurs worldwide.' },
  { icon: Globe2, t: 'Global Reach', d: 'Operations and clients across UK, USA, EU, GCC, and 30+ countries served with consistent excellence.' },
  { icon: Sparkles, t: 'Professional Approach', d: 'White-glove processes, premium communication, and meticulous attention to every detail of your business.' },
  { icon: ShieldCheck, t: 'Trust & Reliability', d: 'Verified, compliant and secure processes — your business and data are always protected with us.' },
  { icon: TrendingUp, t: 'Business Growth Focus', d: 'Every engagement is built around measurable, sustainable revenue and marketplace growth.' },
]

export default function AboutPage() {
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <SectionLabel>About Us</SectionLabel>
            <h1 className="mt-5 text-5xl sm:text-6xl font-extrabold leading-tight">
              <span className="text-white">Your Global </span>
              <span className="text-gradient-gold">Ecommerce Growth Partner</span>
            </h1>
            <p className="mt-6 text-white/70 text-lg leading-relaxed">
              Sultan HB Solutions is an international ecommerce solutions company helping online entrepreneurs and businesses build, scale, and manage successful ecommerce operations worldwide.
            </p>
            <p className="mt-4 text-white/65 leading-relaxed">
              From company formation and seller account setup to warehousing and automation, we provide premium business solutions designed for global growth. Our team combines decade-deep marketplace expertise with white-glove service to deliver outcomes our clients can feel.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-3xl border border-dashed border-[#FFD700]/30" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-strong glow-blue">
                <Image src={FOUNDER_PHOTO} alt="Baqir Sultan - Founder & CEO" fill className="object-cover" sizes="600px" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a66c2]/20 border border-[#0a66c2]/40 text-[10px] font-bold tracking-[0.2em] text-[#7CB7FF] uppercase">
                    <Sparkles className="w-3 h-3" /> Founder &amp; CEO
                  </div>
                  <h3 className="mt-3 text-3xl font-extrabold text-white">Baqir Sultan</h3>
                  <p className="text-[#FFD700]/90 text-sm font-medium">Sultan HB Solutions</p>
                  <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0a66c2] hover:bg-[#0d7ae1] text-white text-xs font-semibold transition">
                    <Linkedin className="w-3.5 h-3.5" /> Connect on LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.05}>
              <div className="glass gradient-border-card rounded-2xl p-7 h-full hover:translate-y-[-3px] transition">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0B1120] border border-[#FFD700]/30 flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-[#FFD700]" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{v.t}</h3>
                <p className="text-white/65 leading-relaxed text-sm">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
