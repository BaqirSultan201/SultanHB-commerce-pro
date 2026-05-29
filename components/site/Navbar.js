'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Crown } from 'lucide-react'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}
    >
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}>
        <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${scrolled ? 'glass-strong shadow-2xl' : 'bg-transparent'}`}>
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FFD700] via-[#FFC400] to-[#B8860B] flex items-center justify-center glow-gold">
                <Crown className="w-5 h-5 text-[#0B1120]" strokeWidth={2.5} />
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-base tracking-tight">Sultan HB</span>
              <span className="text-[10px] tracking-[0.25em] text-[#FFD700]/80 font-medium">SOLUTIONS</span>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${pathname === l.href ? 'text-[#FFD700]' : 'text-white/80 hover:text-white'}`}
              >
                {l.label}
                {pathname === l.href && (
                  <motion.span layoutId="nav-underline" className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-gradient-to-r from-transparent via-[#FFD700] to-transparent" />
                )}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1120] bg-gradient-to-r from-[#FFD700] to-[#FFC400] hover:from-[#FFE34F] hover:to-[#FFD700] transition-all glow-gold"
            >
              Get Started
            </Link>
          </div>
          <button className="lg:hidden p-2 text-white" onClick={() => setOpen(!open)} aria-label="menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1"
            >
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium ${pathname === l.href ? 'bg-white/5 text-[#FFD700]' : 'text-white/85 hover:bg-white/5'}`}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setOpen(false)} className="mt-2 text-center px-4 py-3 rounded-xl text-sm font-semibold text-[#0B1120] bg-gradient-to-r from-[#FFD700] to-[#FFC400]">Get Started</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
