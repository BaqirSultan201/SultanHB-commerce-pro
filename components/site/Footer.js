import Link from 'next/link'
import { Crown, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, MessageCircle } from 'lucide-react'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/baqir-sultan-025715300'
const WA = (process.env.NEXT_PUBLIC_WHATSAPP || '+923468586109').replace(/\D/g, '')

const socials = [
  { Icon: Linkedin, href: LINKEDIN_URL, label: 'LinkedIn', color: '#0a66c2' },
  { Icon: MessageCircle, href: `https://wa.me/${WA}`, label: 'WhatsApp', color: '#25D366' },
  { Icon: Instagram, href: '#', label: 'Instagram', color: '#E1306C' },
  { Icon: Facebook, href: '#', label: 'Facebook', color: '#1877F2' },
  { Icon: Twitter, href: '#', label: 'Twitter', color: '#1DA1F2' },
]

export default function Footer() {
  return (
    <footer className="relative mt-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/60 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FFD700]/[0.04] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] via-[#FFC400] to-[#B8860B] flex items-center justify-center glow-gold">
                <Crown className="w-5 h-5 text-[#0B1120]" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-lg">Sultan HB</span>
                <span className="text-[10px] tracking-[0.25em] text-[#FFD700]/80">SOLUTIONS</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Premium ecommerce solutions empowering online entrepreneurs worldwide. Amazon, eBay, Walmart, UK LTD, USA LLC, warehousing &amp; more.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="group relative w-10 h-10 rounded-xl glass flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{ '--glow': color }}
                >
                  <Icon className="w-4 h-4 relative z-10" />
                  <span
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `radial-gradient(circle at center, ${color}33 0%, transparent 70%)`, boxShadow: `0 0 25px ${color}55` }}
                  />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[['Home','/'], ['Services','/services'], ['About','/about'], ['FAQ','/faq'], ['Contact','/contact']].map(([t,h]) => (
                <li key={h}><Link href={h} className="text-white/65 hover:text-[#FFD700] transition">{t}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {['Amazon Seller Services','eBay Seller Accounts','Walmart Seller Setup','UK LTD Formation','USA LLC Formation','Warehousing Services'].map(s => (
                <li key={s}><Link href="/services" className="text-white/65 hover:text-[#FFD700] transition">{s}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-[#FFD700] shrink-0" /><a href="mailto:sultanhbsolutions@gmail.com" className="hover:text-white break-all">sultanhbsolutions@gmail.com</a></li>
              <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-[#FFD700] shrink-0" /><a href="tel:+923468586109" className="hover:text-white">+92 346 8586109</a></li>
              <li className="flex items-start gap-2"><Linkedin className="w-4 h-4 mt-0.5 text-[#FFD700] shrink-0" /><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-white">linkedin.com/in/baqir-sultan</a></li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-[#FFD700] shrink-0" /><span>Global Operations · UK · USA</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Sultan HB Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#FFD700]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#FFD700]">Terms &amp; Conditions</Link>
            <Link href="/admin" className="hover:text-[#FFD700]">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
