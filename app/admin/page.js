'use client'
import { useEffect, useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedBackground from '@/components/site/AnimatedBackground'
import { Crown, LogOut, Search, Users, Mail, Clock, CheckCircle2, Briefcase, Trash2, X, ExternalLink, Filter, ArrowUpRight, Loader2, Phone, MessageSquare, Save, Globe } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

const STATUS = [
  { v: 'new', label: 'New', color: 'from-blue-500 to-blue-700', text: 'text-blue-300', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  { v: 'contacted', label: 'Contacted', color: 'from-amber-500 to-amber-700', text: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  { v: 'in_progress', label: 'In Progress', color: 'from-purple-500 to-purple-700', text: 'text-purple-300', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
  { v: 'completed', label: 'Completed', color: 'from-emerald-500 to-emerald-700', text: 'text-emerald-300', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
]
const statusOf = (s) => STATUS.find(x => x.v === s) || STATUS[0]

export default function AdminDashboard() {
  const router = useRouter()
  const [me, setMe] = useState(null)
  const [stats, setStats] = useState(null)
  const [leads, setLeads] = useState([])
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  const load = async () => {
    try {
      const [meR, statsR, leadsR] = await Promise.all([
        fetch('/api/admin/me'),
        fetch('/api/admin/stats'),
        fetch(`/api/admin/leads?status=${filter}&q=${encodeURIComponent(q)}`),
      ])
      if (meR.status === 401) { router.push('/admin/login'); return }
      const meData = await meR.json()
      const statsData = await statsR.json()
      const leadsData = await leadsR.json()
      setMe(meData)
      setStats(statsData)
      setLeads(leadsData.items || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() /* eslint-disable-next-line */ }, [])
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t) /* eslint-disable-next-line */ }, [q, filter])

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const updateLead = async (id, payload) => {
    const res = await fetch(`/api/admin/leads/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    const data = await res.json()
    if (!res.ok) { toast.error(data?.error || 'Update failed'); return false }
    toast.success('Saved')
    setLeads(prev => prev.map(l => l.id === id ? { ...l, ...payload } : l))
    setSelected(prev => prev && prev.id === id ? { ...prev, ...payload } : prev)
    return true
  }

  const deleteLead = async (id) => {
    if (!confirm('Delete this lead permanently?')) return
    const res = await fetch(`/api/admin/leads/${id}`, { method: 'DELETE' })
    if (res.ok) {
      toast.success('Deleted')
      setLeads(prev => prev.filter(l => l.id !== id))
      setSelected(null)
      load()
    } else toast.error('Failed to delete')
  }

  const cards = useMemo(() => stats ? [
    { t: 'Total Leads', v: stats.total, Icon: Users, accent: 'from-[#FFD700] to-[#B8860B]', text: 'text-[#0B1120]' },
    { t: 'New Messages', v: stats.new, Icon: Mail, accent: 'from-blue-500 to-blue-700', text: 'text-white' },
    { t: 'Active Clients', v: stats.contacted + stats.inProgress, Icon: Briefcase, accent: 'from-purple-500 to-purple-700', text: 'text-white' },
    { t: 'Completed', v: stats.completed, Icon: CheckCircle2, accent: 'from-emerald-500 to-emerald-700', text: 'text-white' },
  ] : [], [stats])

  const maxTimeline = useMemo(() => Math.max(1, ...(stats?.timeline || []).map(t => t.c)), [stats])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1120] text-white">
      <Loader2 className="w-6 h-6 animate-spin text-[#FFD700]" />
    </div>
  )

  return (
    <div className="relative min-h-screen text-white">
      <AnimatedBackground />
      {/* Sidebar / Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#0B1120]/70 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FFD700] via-[#FFC400] to-[#B8860B] flex items-center justify-center glow-gold"><Crown className="w-5 h-5 text-[#0B1120]" strokeWidth={2.5} /></div>
            <div className="leading-none">
              <p className="text-[10px] tracking-[0.25em] text-[#FFD700]/80">SULTAN HB CRM</p>
              <p className="text-sm font-semibold">Lead Management</p>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/" target="_blank" className="hidden sm:inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white"><Globe className="w-3.5 h-3.5" /> View Site <ExternalLink className="w-3 h-3" /></Link>
            <span className="hidden md:inline-flex text-xs text-white/55">Signed in as <span className="text-white ml-1">{me?.username}</span></span>
            <button onClick={logout} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs glass hover:border-red-400/40 text-white/80 hover:text-red-300 transition"><LogOut className="w-3.5 h-3.5" /> Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold"><span className="text-white">Dashboard </span><span className="text-gradient-gold">Overview</span></h1>
        <p className="text-white/55 mt-1 text-sm">Track and manage every lead, inquiry and client in one place.</p>

        {/* Stat cards */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, i) => (
            <motion.div key={c.t} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}} className="relative glass-strong rounded-2xl p-5 overflow-hidden gradient-border-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">{c.t}</p>
                  <p className="mt-2 text-3xl font-extrabold">{c.v ?? 0}</p>
                </div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.accent} flex items-center justify-center`}>
                  <c.Icon className={`w-5 h-5 ${c.text}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts row */}
        <div className="mt-6 grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 glass-strong rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Leads (last 14 days)</h3>
              <span className="text-[11px] text-white/50">Daily submissions</span>
            </div>
            <div className="h-48 flex items-end gap-1.5">
              {(stats?.timeline || []).map((t) => (
                <div key={t.d} className="flex-1 flex flex-col items-center justify-end gap-1.5 group">
                  <div className="text-[10px] text-white/40 opacity-0 group-hover:opacity-100 transition">{t.c}</div>
                  <div
                    className="w-full rounded-md bg-gradient-to-t from-[#1E3A8A] to-[#FFD700] hover:from-[#2540a8] hover:to-[#FFE34F] transition-all"
                    style={{ height: `${(t.c / maxTimeline) * 100 || 4}%`, minHeight: '4px' }}
                  />
                  <div className="text-[9px] text-white/40">{t.d.slice(5)}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-strong rounded-2xl p-5">
            <h3 className="font-semibold mb-4">Top Services Requested</h3>
            <div className="space-y-3">
              {(stats?.services || []).length === 0 && <p className="text-xs text-white/40">No service data yet</p>}
              {(stats?.services || []).map(s => {
                const max = Math.max(1, ...(stats?.services || []).map(x => x.count))
                return (
                  <div key={s._id}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/80 truncate">{s._id || 'Unspecified'}</span>
                      <span className="text-[#FFD700] font-semibold">{s.count}</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#FFD700] to-[#B8860B]" style={{ width: `${(s.count / max) * 100}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name, email, phone, service, message..." className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#FFD700]/50 focus:outline-none text-sm" />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <Filter className="w-4 h-4 text-white/50" />
            <button onClick={()=>setFilter('all')} className={`px-3 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${filter==='all'?'bg-[#FFD700] text-[#0B1120]':'glass text-white/70 hover:text-white'}`}>All</button>
            {STATUS.map(s => (
              <button key={s.v} onClick={()=>setFilter(s.v)} className={`px-3 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${filter===s.v?'bg-[#FFD700] text-[#0B1120]':'glass text-white/70 hover:text-white'}`}>{s.label}</button>
            ))}
          </div>
        </div>

        {/* Leads table */}
        <div className="mt-4 glass-strong rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.15em] text-white/50">
                  <th className="text-left px-5 py-4">Lead</th>
                  <th className="text-left px-5 py-4 hidden md:table-cell">Service</th>
                  <th className="text-left px-5 py-4 hidden lg:table-cell">Contact</th>
                  <th className="text-left px-5 py-4">Status</th>
                  <th className="text-left px-5 py-4 hidden sm:table-cell">Date</th>
                  <th className="text-right px-5 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 && (
                  <tr><td colSpan={6} className="px-5 py-16 text-center text-white/50">No leads yet. Submissions from the contact form will appear here.</td></tr>
                )}
                {leads.map(l => {
                  const st = statusOf(l.status)
                  return (
                    <tr key={l.id} onClick={()=>setSelected(l)} className="border-t border-white/5 hover:bg-white/[0.03] cursor-pointer">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FFD700] to-[#B8860B] text-[#0B1120] font-bold text-xs flex items-center justify-center shrink-0">{(l.name||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()}</div>
                          <div>
                            <p className="font-semibold text-white">{l.name}</p>
                            <p className="text-xs text-white/55 break-all">{l.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell text-white/75">{l.service || <span className="text-white/30">—</span>}</td>
                      <td className="px-5 py-4 hidden lg:table-cell text-white/65 text-xs">{l.phone || <span className="text-white/30">—</span>}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${st.bg} ${st.text} border ${st.border}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current" /> {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 hidden sm:table-cell text-white/55 text-xs whitespace-nowrap">{new Date(l.createdAt).toLocaleDateString()} <span className="text-white/30">{new Date(l.createdAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span></td>
                      <td className="px-5 py-4 text-right">
                        <ArrowUpRight className="w-4 h-4 text-white/40 inline" />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Lead detail drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
            <motion.aside initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring', damping:30, stiffness:280}} className="fixed top-0 right-0 z-50 h-full w-full md:w-[520px] bg-[#0B1120] border-l border-white/10 overflow-y-auto">
              <div className="sticky top-0 bg-[#0B1120]/95 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <h3 className="font-semibold">Lead Details</h3>
                <button onClick={()=>setSelected(null)} className="w-8 h-8 rounded-lg glass hover:border-white/30 flex items-center justify-center"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FFD700] to-[#B8860B] text-[#0B1120] font-bold flex items-center justify-center">{(selected.name||'?').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()}</div>
                  <div>
                    <p className="text-xl font-bold">{selected.name}</p>
                    <p className="text-xs text-white/50">Created {new Date(selected.createdAt).toLocaleString()}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 text-sm">
                  <a href={`mailto:${selected.email}`} className="glass rounded-xl p-3 flex items-center gap-3 hover:border-[#FFD700]/40"><Mail className="w-4 h-4 text-[#FFD700]" /> <span className="break-all">{selected.email}</span></a>
                  {selected.phone && <a href={`tel:${selected.phone}`} className="glass rounded-xl p-3 flex items-center gap-3 hover:border-[#FFD700]/40"><Phone className="w-4 h-4 text-[#FFD700]" /> {selected.phone}</a>}
                  {selected.phone && <a href={`https://wa.me/${selected.phone.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="glass rounded-xl p-3 flex items-center gap-3 hover:border-emerald-400/40"><MessageSquare className="w-4 h-4 text-emerald-400" /> WhatsApp</a>}
                  {selected.service && <div className="glass rounded-xl p-3 flex items-center gap-3"><Briefcase className="w-4 h-4 text-[#FFD700]" /> {selected.service}</div>}
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">Message</p>
                  <div className="glass rounded-xl p-4 text-sm leading-relaxed text-white/85 whitespace-pre-wrap">{selected.message}</div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    {STATUS.map(s => (
                      <button key={s.v} onClick={()=>updateLead(selected.id, { status: s.v })} className={`px-3 py-2 rounded-lg text-xs font-semibold border transition ${selected.status===s.v? `${s.bg} ${s.text} ${s.border}` : 'border-white/10 text-white/65 hover:text-white hover:border-white/30'}`}>{s.label}</button>
                    ))}
                  </div>
                </div>

                <NotesField initial={selected.notes||''} onSave={(notes)=>updateLead(selected.id, { notes })} />

                <button onClick={()=>deleteLead(selected.id)} className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-300 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 transition"><Trash2 className="w-3.5 h-3.5" /> Delete Lead</button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function NotesField({ initial, onSave }) {
  const [val, setVal] = useState(initial)
  const [saving, setSaving] = useState(false)
  useEffect(() => { setVal(initial) }, [initial])
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] uppercase tracking-[0.15em] text-white/50">Notes</p>
        <button disabled={saving || val===initial} onClick={async()=>{ setSaving(true); await onSave(val); setSaving(false) }} className="inline-flex items-center gap-1 text-[11px] text-[#FFD700] disabled:opacity-40"><Save className="w-3 h-3" /> Save</button>
      </div>
      <textarea value={val} onChange={e=>setVal(e.target.value)} rows={4} placeholder="Add private notes about this lead..." className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-[#FFD700]/50 focus:outline-none p-3 text-sm text-white/90" />
    </div>
  )
}
