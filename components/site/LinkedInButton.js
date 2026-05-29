'use client'
import { motion } from 'framer-motion'
import { Linkedin } from 'lucide-react'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/baqir-sultan-025715300'

export default function LinkedInButton({ size = 'md', label = false, className = '' }) {
  const sizes = { sm: 'w-9 h-9', md: 'w-11 h-11', lg: 'w-12 h-12' }
  const icon = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' }
  return (
    <motion.a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(10,102,194,0.55), 0 0 80px rgba(10,102,194,0.25)' }}
      whileTap={{ scale: 0.96 }}
      className={`group inline-flex items-center gap-2 ${className}`}
      aria-label="LinkedIn"
    >
      <span className={`relative ${sizes[size]} rounded-xl flex items-center justify-center bg-[#0a66c2]/15 border border-[#0a66c2]/40 text-[#7CB7FF] group-hover:bg-[#0a66c2] group-hover:text-white transition-all duration-300 overflow-hidden`}>
        <Linkedin className={icon[size]} strokeWidth={2} />
        <span className="absolute inset-0 rounded-xl bg-[#0a66c2]/0 group-hover:bg-[#0a66c2]/20 transition pointer-events-none" />
      </span>
      {label && <span className="text-sm font-semibold text-white/85 group-hover:text-[#7CB7FF] transition">LinkedIn</span>}
    </motion.a>
  )
}
