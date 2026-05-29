'use client'
import PageShell from '@/components/site/PageShell'
import { Reveal, SectionLabel } from '@/components/site/Section'
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, ShieldCheck, Linkedin, CheckCircle2, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import LinkedInButton from '@/components/site/LinkedInButton'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/baqir-sultan-025715300'
const SERVICES = ['Amazon Seller Services','eBay Seller Accounts','Walmart Seller Setup','UK LTD Formation','USA LLC Formation','Warehousing Services','Product Sourcing','Ecommerce Automation','Store Management','Verification Services','Business Consultation','Virtual Assistance','Payment Solutions','Product Hunting','Account Creation','Other']

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '', hp: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (form.hp) return // honeypot
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, email and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error('Please enter a valid email address.')
      return
    }
    if (form.message.trim().length < 8) {
      toast.error('Message is too short.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Failed')
      setSuccess(true)
      toast.success('Message sent successfully!')
      setForm({ name: '', email: '', phone: '', service: '', message: '', hp: '' })
    } catch (err) {
      toast.error(err.message || 'Could not send. Try WhatsApp.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal>
            <SectionLabel>Contact Us</SectionLabel>
            <h1 className="mt-5 text-5xl sm:text-6xl font-extrabold leading-tight">
              <span className="text-white">Let’s Build Your </span>
              <span className="text-gradient-gold">Ecommerce Success</span>
              <span className="text-white"> Together.</span>
            </h1>
            <p className="mt-5 text-white/65 text-lg">Premium response within 24 hours. Reach us anytime via the form, email, WhatsApp, or LinkedIn.</p>
            <p className="mt-3 text-sm text-[#7CB7FF]/90">Follow us on LinkedIn for professional ecommerce insights and updates.</p>

            <div className="mt-10 space-y-4">
              <a href="mailto:sultanhbsolutions@gmail.com" className="flex items-center gap-4 glass rounded-2xl p-5 hover:border-[#FFD700]/40 transition">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#B8860B] flex items-center justify-center"><Mail className="w-5 h-5 text-[#0B1120]" /></div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Email</p>
                  <p className="text-white font-semibold">sultanhbsolutions@gmail.com</p>
                </div>
              </a>
              <a href="tel:+923468586109" className="flex items-center gap-4 glass rounded-2xl p-5 hover:border-[#FFD700]/40 transition">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#B8860B] flex items-center justify-center"><Phone className="w-5 h-5 text-[#0B1120]" /></div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Phone / WhatsApp</p>
                  <p className="text-white font-semibold">+92 346 8586109</p>
                </div>
              </a>
              <a href="https://wa.me/923468586109?text=Hello%20Sultan%20HB%20Solutions%2C%20I%20want%20to%20know%20more%20about%20your%20ecommerce%20services." target="_blank" rel="noreferrer" className="flex items-center gap-4 glass rounded-2xl p-5 hover:border-emerald-400/40 transition">
                <div className="w-12 h-12 rounded-xl bg-[#25D366] flex items-center justify-center"><MessageCircle className="w-5 h-5 text-white" /></div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">WhatsApp Direct</p>
                  <p className="text-white font-semibold">Chat with us instantly</p>
                </div>
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="flex items-center gap-4 glass rounded-2xl p-5 hover:border-[#0a66c2]/60 hover:shadow-[0_0_40px_-10px_rgba(10,102,194,0.5)] transition">
                <div className="w-12 h-12 rounded-xl bg-[#0a66c2] flex items-center justify-center"><Linkedin className="w-5 h-5 text-white" /></div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">LinkedIn</p>
                  <p className="text-white font-semibold">Connect with Baqir Sultan</p>
                </div>
              </a>
              <div className="flex items-center gap-4 glass rounded-2xl p-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0B1120] border border-[#FFD700]/30 flex items-center justify-center"><MapPin className="w-5 h-5 text-[#FFD700]" /></div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Global Operations</p>
                  <p className="text-white font-semibold">UK · USA · Worldwide</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#FFD700]" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/50">Response</p>
                  <p className="text-sm font-semibold text-white">Within 24 hours</p>
                </div>
              </div>
              <div className="glass rounded-xl p-4 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#FFD700]" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/50">Confidential</p>
                  <p className="text-sm font-semibold text-white">100% Secure</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass-strong rounded-3xl p-7 md:p-9 space-y-4 relative overflow-hidden">
              <h3 className="text-2xl font-bold text-white">Send us a message</h3>
              <p className="text-sm text-white/55">Tell us about your project and we’ll respond with a tailored plan.</p>
              {/* Honeypot */}
              <input type="text" name="website" value={form.hp} onChange={e=>setForm({...form, hp: e.target.value})} tabIndex={-1} autoComplete="off" className="absolute opacity-0 -left-[9999px] pointer-events-none" aria-hidden="true" />
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs text-white/60 mb-1.5 block">Full Name *</label>
                  <Input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="John Smith" className="bg-white/5 border-white/10 text-white placeholder:text-white/30" />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-1.5 block">Email *</label>
                  <Input type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} placeholder="john@company.com" className="bg-white/5 border-white/10 text-white placeholder:text-white/30" />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-1.5 block">Phone Number</label>
                  <Input value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} placeholder="+1 555 000 0000" className="bg-white/5 border-white/10 text-white placeholder:text-white/30" />
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-1.5 block">Selected Service</label>
                  <select value={form.service} onChange={e=>setForm({...form, service: e.target.value})} className="w-full h-10 rounded-md bg-white/5 border border-white/10 text-white text-sm px-3 focus:outline-none focus:border-[#FFD700]/50">
                    <option value="" className="bg-[#0B1120]">Select a service…</option>
                    {SERVICES.map(s => <option key={s} value={s} className="bg-[#0B1120]">{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-white/60 mb-1.5 block">Your Message *</label>
                <Textarea value={form.message} onChange={e=>setForm({...form, message: e.target.value})} rows={5} placeholder="Tell us about your goals and how we can help..." className="bg-white/5 border-white/10 text-white placeholder:text-white/30" />
              </div>
              <Button type="submit" disabled={loading} className="w-full h-12 bg-gradient-to-r from-[#FFD700] to-[#FFC400] hover:from-[#FFE34F] hover:to-[#FFD700] text-[#0B1120] font-bold text-base glow-gold">
                {loading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...</>) : (<><Send className="w-4 h-4 mr-2" /> Send Message</>)}
              </Button>
              <p className="text-[11px] text-white/40 text-center">By submitting you agree to our Privacy Policy. We never share your data.</p>
            </form>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal>
          <div className="mt-16 relative rounded-3xl overflow-hidden glass-strong h-[380px]">
            <iframe
              title="Sultan HB Solutions Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d425151.0!2d-0.249574!3d51.5287718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2suk!4v1700000000000"
              className="w-full h-full grayscale brightness-75 contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0B1120] via-transparent to-transparent" />
          </div>
        </Reveal>
      </section>

      {/* Success popup */}
      <AnimatePresence>
        {success && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSuccess(false)} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
            <motion.div initial={{opacity:0, scale:0.9, y:20}} animate={{opacity:1, scale:1, y:0}} exit={{opacity:0, scale:0.9}} className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <div className="glass-strong rounded-3xl p-8 md:p-10 max-w-md w-full text-center pointer-events-auto relative overflow-hidden">
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-emerald-500/30 blur-3xl" />
                <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring', stiffness:260, damping:18, delay:0.1}} className="relative w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-5 shadow-[0_0_50px_rgba(16,185,129,0.5)]">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="relative text-2xl font-bold text-white">Message Sent <span className="text-gradient-gold">Successfully!</span></h3>
                <p className="relative mt-2 text-white/65 text-sm">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a href="https://wa.me/923468586109?text=Hello%20Sultan%20HB%20Solutions%2C%20I%20want%20to%20know%20more%20about%20your%20ecommerce%20services." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] text-white font-semibold text-sm">Chat on WhatsApp</a>
                  <LinkedInButton size="md" label />
                </div>
                <button onClick={()=>setSuccess(false)} className="relative mt-6 text-xs text-white/50 hover:text-white">Close</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
