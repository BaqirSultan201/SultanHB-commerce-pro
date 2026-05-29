'use client'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Check, Globe2, Rocket, ShieldCheck, Sparkles, Star, Zap, TrendingUp, Award, Clock, HeadphonesIcon, ChevronDown } from 'lucide-react'
import PageShell from '@/components/site/PageShell'
import ServicesGrid from '@/components/site/ServicesGrid'
import { Reveal, SectionLabel } from '@/components/site/Section'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import LinkedInButton from '@/components/site/LinkedInButton'
import ConnectSection from '@/components/site/ConnectSection'

const trustPoints = [
  { icon: Globe2, t: 'Trusted by Global Clients' },
  { icon: Rocket, t: 'International Ecommerce Solutions' },
  { icon: Zap, t: 'Fast & Professional Services' },
  { icon: ShieldCheck, t: 'UK & USA Business Support' },
]

const whyChoose = [
  { icon: Globe2, t: 'International Experience', d: 'Decade-deep expertise serving clients across 30+ countries with proven global ecommerce playbooks.' },
  { icon: Award, t: 'Premium Client Support', d: 'Dedicated account managers, white-glove onboarding, and 24/7 priority support for every client.' },
  { icon: Zap, t: 'Fast Delivery', d: 'Speed without compromise — most services delivered in days, not weeks, with full transparency.' },
  { icon: ShieldCheck, t: 'Trusted Solutions', d: 'Verified, compliant, and secure processes built to scale with major marketplaces worldwide.' },
  { icon: TrendingUp, t: 'Business Growth Focus', d: 'Every engagement is engineered for measurable revenue growth and long-term marketplace success.' },
  { icon: HeadphonesIcon, t: 'Secure & Confidential', d: 'Enterprise-grade confidentiality. Your data, accounts, and business operations stay protected.' },
]

const stats = [
  { v: '100+', l: 'Global Clients' },
  { v: '500+', l: 'Services Delivered' },
  { v: '30+', l: 'Countries Served' },
  { v: '24/7', l: 'Premium Support' },
]

const testimonials = [
  { n: 'James Whitfield', r: 'CEO, Whitfield Commerce · UK', q: 'Sultan HB Solutions transformed how we operate on Amazon. Within 90 days our UK account scaled to numbers we hadn’t hit in two years. Truly world-class.', a: 'JW' },
  { n: 'Aisha Rahman', r: 'Founder, Nova Goods · USA', q: 'From LLC formation to warehousing and automation — they handled everything. The professionalism, speed, and clarity are unmatched in the industry.', a: 'AR' },
  { n: 'Daniel Becker', r: 'Director, BeckerHub · Germany', q: 'These are the people you want in your corner. Their sourcing team found us a winning product that now does 6-figures monthly. Priceless partnership.', a: 'DB' },
  { n: 'Sophie Laurent', r: 'Brand Owner, Laurent & Co · France', q: 'Premium experience from day one. Their UK warehousing and prep service is the smoothest I’ve used — fast, secure, and consistently reliable.', a: 'SL' },
]

const faqs = [
  { q: 'How long does account setup take?', a: 'Most ecommerce account setups complete within 3–10 business days depending on the marketplace and verification requirements. Premium clients get priority processing.' },
  { q: 'Do you provide UK & USA business support?', a: 'Yes. We offer full UK LTD and USA LLC formation along with bank account assistance, registered agent services, EIN, and ongoing compliance support.' },
  { q: 'What ecommerce platforms do you support?', a: 'Amazon, eBay, Walmart, Shopify, Etsy, and other major global marketplaces. Our team holds deep expertise across both seller central and vendor central environments.' },
  { q: 'Do you offer warehousing solutions?', a: 'Absolutely. We operate premium warehousing services in the UK and USA including FBA prep, label compliance, inventory management, and international forwarding.' },
  { q: 'How can I contact support?', a: 'You can reach us via WhatsApp at +92 346 8586109, email sultanhbsolutions@gmail.com, or use the contact form on our website for a guaranteed fast response.' },
  { q: 'Are your services secure and professional?', a: 'Every engagement follows strict confidentiality protocols, compliance standards, and verified processes. Your accounts and business information are always protected.' },
  { q: 'Do you help with ecommerce automation?', a: 'Yes — we provide proven automation systems for inventory, listings, customer service, and store operations to help you scale without operational chaos.' },
]

export default function HomePage() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3])

  return (
    <PageShell>
      {/* HERO */}
      <section ref={heroRef} className="relative pt-8 pb-24 md:pb-32 overflow-hidden">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <SectionLabel>Premium Ecommerce Solutions · Worldwide</SectionLabel>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]"
              >
                <span className="text-white">Scale Your Ecommerce</span>
                <br />
                <span className="text-gradient-gold glow-text">Business Globally</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed"
              >
                Premium Amazon, eBay, Walmart & Ecommerce Solutions trusted worldwide. We help entrepreneurs scale internationally through powerful ecommerce solutions, company formations, warehousing, automation and account services.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link href="/contact" className="group relative inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFC400] text-[#0B1120] font-bold text-sm shadow-[0_10px_40px_-10px_rgba(255,215,0,0.6)] hover:shadow-[0_20px_60px_-10px_rgba(255,215,0,0.8)] transition-all duration-300">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  <span className="absolute inset-0 rounded-xl shimmer" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-xl glass-strong text-white font-semibold text-sm hover:border-[#FFD700]/40 transition-all">
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <LinkedInButton size="lg" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="mt-10 flex flex-wrap items-center gap-6 text-xs text-white/55"
              >
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#FFD700]" /> 100+ Trusted Clients</div>
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#FFD700]" /> UK & USA Operations</div>
                <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#FFD700]" /> 24/7 Premium Support</div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative aspect-square max-w-[520px] mx-auto">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border border-[#FFD700]/15" />
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }} className="absolute inset-6 rounded-full border border-blue-500/15" />
                <div className="absolute inset-12 rounded-full overflow-hidden glass-strong glow-blue">
                  <Image src="https://images.unsplash.com/photo-1713098965471-d324f294a71d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMG1hcHxlbnwwfHx8Ymx1ZXwxNzgwMDUwNjk2fDA&ixlib=rb-4.1.0&q=85" alt="Global commerce" fill className="object-cover opacity-80" sizes="520px" priority />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120]/40 via-transparent to-[#1E3A8A]/40" />
                </div>
                {/* Floating cards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                  className="absolute -left-4 top-12 glass-strong rounded-2xl p-4 w-[220px] float-slow"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#B8860B] flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-[#0B1120]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/60 uppercase tracking-wider">Revenue Growth</p>
                      <p className="text-white font-bold text-lg">+248%</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                  className="absolute -right-2 bottom-16 glass-strong rounded-2xl p-4 w-[230px] float-slow"
                  style={{ animationDelay: '2s' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] border border-[#FFD700]/30 flex items-center justify-center">
                      <Globe2 className="w-5 h-5 text-[#FFD700]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/60 uppercase tracking-wider">Global Reach</p>
                      <p className="text-white font-bold text-lg">30+ Countries</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
                  className="absolute left-6 -bottom-2 glass-strong rounded-2xl p-3 px-4 float-slow"
                  style={{ animationDelay: '4s' }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {['#FFD700','#3B82F6','#10B981'].map(c => <div key={c} className="w-7 h-7 rounded-full border-2 border-[#0B1120]" style={{background:c}} />)}
                    </div>
                    <div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({length:5}).map((_,i)=><Star key={i} className="w-3 h-3 fill-[#FFD700] text-[#FFD700]" />)}
                      </div>
                      <p className="text-[10px] text-white/60">100+ happy clients</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* TRUST BAR */}
      <section className="relative py-10 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustPoints.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg glass flex items-center justify-center">
                    <p.icon className="w-5 h-5 text-[#FFD700]" />
                  </div>
                  <p className="text-sm font-medium text-white/85">{p.t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-14">
              <SectionLabel>Our Services</SectionLabel>
              <h2 className="mt-5 text-4xl sm:text-5xl font-bold leading-tight">
                <span className="text-white">Premium Solutions Built To </span>
                <span className="text-gradient-gold">Scale Globally</span>
              </h2>
              <p className="mt-5 text-white/65 text-lg">A complete ecosystem of ecommerce services engineered for serious entrepreneurs ready to dominate international marketplaces.</p>
            </div>
          </Reveal>
          <ServicesGrid limit={9} />
          <Reveal delay={0.2}>
            <div className="mt-12 text-center">
              <Link href="/services" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass-strong text-white font-semibold text-sm hover:border-[#FFD700]/50 transition">
                Explore All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>Why Choose Us</SectionLabel>
                <h2 className="mt-5 text-4xl sm:text-5xl font-bold leading-tight text-white">
                  Built for serious <span className="text-gradient-gold">global sellers</span>.
                </h2>
                <p className="mt-5 text-white/65 leading-relaxed">
                  We don’t do templated work. Every client receives a premium, custom-tailored ecommerce strategy backed by deep international experience and obsessive attention to detail.
                </p>
                <div className="mt-8">
                  <div className="relative rounded-2xl overflow-hidden aspect-video glass-strong glow-blue">
                    <Image src="https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Dashboard" fill className="object-cover" sizes="600px" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1120]/80 via-transparent to-[#1E3A8A]/40" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-[#FFD700] tracking-[0.2em] uppercase">Live Performance</p>
                        <p className="text-white font-semibold">Client Dashboard Insights</p>
                      </div>
                      <div className="glass rounded-lg px-3 py-1.5 text-xs text-emerald-400 font-semibold">+24.8% ↑</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {whyChoose.map((w, i) => (
                <Reveal key={w.t} delay={i * 0.05}>
                  <div className="glass gradient-border-card rounded-2xl p-6 h-full hover:translate-y-[-3px] transition-all">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0B1120] border border-[#FFD700]/30 flex items-center justify-center mb-4">
                      <w.icon className="w-5 h-5 text-[#FFD700]" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{w.t}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{w.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative rounded-3xl glass-strong overflow-hidden p-10 md:p-14">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-[#FFD700]/30 blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-[#1E3A8A] blur-3xl" />
              </div>
              <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.l}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-4xl md:text-5xl font-extrabold text-gradient-gold glow-text">{s.v}</div>
                    <div className="mt-2 text-xs md:text-sm text-white/60 tracking-wider uppercase">{s.l}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-14">
              <SectionLabel>Client Stories</SectionLabel>
              <h2 className="mt-5 text-4xl sm:text-5xl font-bold text-white leading-tight">
                Trusted by founders <span className="text-gradient-gold">worldwide</span>
              </h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.n} delay={i * 0.08}>
                <div className="relative glass gradient-border-card rounded-2xl p-7 h-full">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({length:5}).map((_,k)=><Star key={k} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />)}
                  </div>
                  <p className="text-white/80 text-lg leading-relaxed">“{t.q}”</p>
                  <div className="mt-6 flex items-center gap-3 pt-5 border-t border-white/10">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FFD700] to-[#B8860B] flex items-center justify-center text-[#0B1120] font-bold">{t.a}</div>
                    <div>
                      <p className="text-white font-semibold text-sm">{t.n}</p>
                      <p className="text-white/55 text-xs">{t.r}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECT / LINKEDIN */}
      <ConnectSection />

      {/* FAQ */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="mt-5 text-4xl sm:text-5xl font-bold text-white">Questions, <span className="text-gradient-gold">answered</span>.</h2>
            </div>
          </Reveal>
          <Reveal>
            <Accordion type="single" collapsible className="glass-strong rounded-2xl divide-y divide-white/5 px-2">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-0">
                  <AccordionTrigger className="px-5 py-5 text-left text-white hover:no-underline hover:text-[#FFD700] text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5 text-white/65 leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16 text-center">
              <div className="absolute inset-0 opacity-50">
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-[#FFD700]/20 via-[#1E3A8A]/20 to-transparent blur-3xl" />
              </div>
              <div className="relative">
                <SectionLabel>Let’s Build Together</SectionLabel>
                <h2 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                  <span className="text-white">Ready To Scale Your</span><br />
                  <span className="text-gradient-gold glow-text">Ecommerce Business?</span>
                </h2>
                <p className="mt-6 text-white/65 max-w-2xl mx-auto text-lg">Join 100+ global entrepreneurs scaling internationally with Sultan HB Solutions. Premium support. Real results. Worldwide reach.</p>
                <div className="mt-9 flex flex-wrap justify-center gap-4">
                  <Link href="/contact" className="group inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFC400] text-[#0B1120] font-bold shadow-[0_10px_40px_-10px_rgba(255,215,0,0.6)] hover:shadow-[0_20px_60px_-10px_rgba(255,215,0,0.9)] transition-all">
                    Contact Sultan HB Solutions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </Link>
                  <a href="https://wa.me/923468586109" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-4 rounded-xl glass text-white font-semibold hover:border-[#FFD700]/40 transition">
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}
