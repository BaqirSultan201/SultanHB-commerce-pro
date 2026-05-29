'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Crown, Lock, User, ArrowRight, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import AnimatedBackground from '@/components/site/AnimatedBackground'
import { toast } from 'sonner'

export default function AdminLogin() {
  const router = useRouter()
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Login failed')
      toast.success('Welcome back')
      router.push('/admin')
      router.refresh()
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 text-white">
      <AnimatedBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="glass-strong rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFD700] via-[#FFC400] to-[#B8860B] flex items-center justify-center glow-gold">
              <Crown className="w-6 h-6 text-[#0B1120]" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] text-[#FFD700]/80">SULTAN HB CRM</p>
              <h1 className="text-2xl font-bold">Admin Login</h1>
            </div>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-xs text-white/60 mb-1.5 block">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input value={u} onChange={e=>setU(e.target.value)} required autoFocus className="w-full h-11 pl-10 pr-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#FFD700]/50 focus:outline-none text-white" placeholder="admin" />
              </div>
            </div>
            <div>
              <label className="text-xs text-white/60 mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input value={p} onChange={e=>setP(e.target.value)} required type="password" className="w-full h-11 pl-10 pr-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#FFD700]/50 focus:outline-none text-white" placeholder="••••••••" />
              </div>
            </div>
            <button disabled={loading} className="w-full h-11 rounded-lg bg-gradient-to-r from-[#FFD700] to-[#FFC400] hover:from-[#FFE34F] text-[#0B1120] font-bold flex items-center justify-center gap-2 disabled:opacity-60 glow-gold">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>
          <p className="text-[11px] text-white/40 text-center mt-6">Protected area · Sultan HB Solutions CRM</p>
        </div>
      </motion.div>
    </div>
  )
}
