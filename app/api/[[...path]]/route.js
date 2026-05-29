import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { cookies, headers } from 'next/headers'

let cachedClient = null
async function getDb() {
  if (cachedClient) return cachedClient.db(process.env.DB_NAME || 'sultanhb')
  const client = new MongoClient(process.env.MONGO_URL)
  await client.connect()
  cachedClient = client
  return client.db(process.env.DB_NAME || 'sultanhb')
}

function isAdmin() {
  const token = cookies().get('shb_admin')?.value
  return token && token === process.env.ADMIN_TOKEN
}

function unauth() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}

// In-memory rate limiter (per server instance) — 5 submissions / 10 minutes per IP
const RATE = new Map()
const RATE_WINDOW = 10 * 60 * 1000
const RATE_MAX = 5
function rateLimit(ip) {
  const now = Date.now()
  const arr = (RATE.get(ip) || []).filter(t => now - t < RATE_WINDOW)
  if (arr.length >= RATE_MAX) {
    RATE.set(ip, arr)
    return false
  }
  arr.push(now)
  RATE.set(ip, arr)
  // Light periodic cleanup
  if (RATE.size > 2000) {
    for (const [k, v] of RATE.entries()) {
      const f = v.filter(t => now - t < RATE_WINDOW)
      if (f.length === 0) RATE.delete(k); else RATE.set(k, f)
    }
  }
  return true
}

function getIp() {
  const h = headers()
  return (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]))
}

function buildEmailHtml({ name, email, phone, service, message, createdAt, id, ip }) {
  const formatted = new Date(createdAt).toLocaleString('en-GB', { timeZone: 'UTC', dateStyle: 'full', timeStyle: 'short' }) + ' UTC'
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>New Lead — Sultan HB Solutions</title>
</head>
<body style="margin:0;padding:0;background:#0B1120;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#fff;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#0B1120;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;background:linear-gradient(180deg,#111827 0%,#0B1120 100%);border-radius:18px;overflow:hidden;border:1px solid rgba(255,215,0,0.18);">
        <!-- Header -->
        <tr><td style="padding:28px 28px 18px 28px;background:linear-gradient(135deg,rgba(255,215,0,0.10) 0%,rgba(30,58,138,0.20) 100%);border-bottom:1px solid rgba(255,215,0,0.18);">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td>
                <div style="display:inline-block;padding:6px 12px;border-radius:999px;background:rgba(255,215,0,0.12);border:1px solid rgba(255,215,0,0.35);color:#FFD700;font-size:10px;letter-spacing:3px;font-weight:700;text-transform:uppercase;">New Lead</div>
                <div style="margin-top:14px;color:#FFD700;font-size:11px;letter-spacing:4px;font-weight:600;">SULTAN HB SOLUTIONS</div>
                <div style="margin-top:4px;color:#fff;font-size:24px;font-weight:800;line-height:1.2;">A new inquiry just arrived</div>
                <div style="margin-top:6px;color:rgba(255,255,255,0.6);font-size:13px;">${escapeHtml(formatted)}</div>
              </td>
              <td align="right" valign="top">
                <div style="display:inline-block;width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#FFD700,#B8860B);text-align:center;line-height:48px;font-size:24px;">👑</div>
              </td>
            </tr>
          </table>
        </td></tr>

        <!-- Body -->
        <tr><td style="padding:24px 28px 8px 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;border-spacing:0 10px;">
            ${row('Full Name', name)}
            ${row('Email', `<a href="mailto:${escapeHtml(email)}" style="color:#FFD700;text-decoration:none;">${escapeHtml(email)}</a>`)}
            ${phone ? row('Phone / WhatsApp', `<a href="tel:${escapeHtml(phone)}" style="color:#FFD700;text-decoration:none;">${escapeHtml(phone)}</a>`) : ''}
            ${service ? row('Service Interested In', `<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(255,215,0,0.12);border:1px solid rgba(255,215,0,0.35);color:#FFD700;font-weight:600;font-size:12px;">${escapeHtml(service)}</span>`) : ''}
            ${row('Submitted', escapeHtml(formatted))}
          </table>

          <div style="margin-top:18px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);padding:18px;">
            <div style="font-size:10px;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.55);font-weight:700;">Message</div>
            <div style="margin-top:8px;color:#fff;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
          </div>

          <!-- CTA buttons -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;">
            <tr>
              <td align="center">
                <a href="mailto:${escapeHtml(email)}" style="display:inline-block;padding:13px 22px;border-radius:12px;background:linear-gradient(135deg,#FFD700,#FFC400);color:#0B1120;font-weight:800;font-size:13px;text-decoration:none;letter-spacing:0.3px;">Reply by Email →</a>
                ${phone ? `&nbsp;&nbsp;<a href="https://wa.me/${escapeHtml(String(phone).replace(/\D/g,''))}" style="display:inline-block;padding:13px 22px;border-radius:12px;background:#25D366;color:#fff;font-weight:800;font-size:13px;text-decoration:none;letter-spacing:0.3px;">WhatsApp ${escapeHtml(phone)}</a>` : ''}
              </td>
            </tr>
          </table>

          <div style="margin-top:18px;padding:14px 16px;border-radius:12px;background:rgba(10,102,194,0.10);border:1px solid rgba(10,102,194,0.30);color:rgba(255,255,255,0.75);font-size:12px;line-height:1.5;">
            <strong style="color:#7CB7FF;">CRM Reference</strong> · Lead ID: <code style="color:#FFD700;background:rgba(0,0,0,0.3);padding:2px 6px;border-radius:4px;font-size:11px;">${escapeHtml(id)}</code>
            <div style="margin-top:6px;color:rgba(255,255,255,0.55);">View &amp; manage this lead inside your Sultan HB CRM admin dashboard.</div>
          </div>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:18px 28px 26px 28px;border-top:1px solid rgba(255,255,255,0.06);background:rgba(0,0,0,0.2);">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="color:rgba(255,255,255,0.45);font-size:11px;">© ${new Date().getFullYear()} Sultan HB Solutions · Premium Ecommerce Solutions Worldwide</td>
              <td align="right" style="color:rgba(255,255,255,0.45);font-size:11px;">IP: ${escapeHtml(ip || 'n/a')}</td>
            </tr>
          </table>
        </td></tr>
      </table>
      <div style="max-width:620px;margin:14px auto 0;color:rgba(255,255,255,0.35);font-size:11px;text-align:center;">This email was automatically generated by your Sultan HB Solutions website contact form.</div>
    </td></tr>
  </table>
</body>
</html>`
}

function row(label, valueHtml) {
  return `<tr><td style="padding:0;">
    <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:14px 16px;">
      <div style="font-size:10px;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.55);font-weight:700;">${escapeHtml(label)}</div>
      <div style="margin-top:6px;color:#fff;font-size:15px;font-weight:600;word-break:break-word;">${valueHtml}</div>
    </div>
  </td></tr>`
}

async function sendFormspree(lead, ip) {
  const formId = process.env.FORMSPREE_FORM_ID
  if (!formId) return { ok: false, skipped: true, reason: 'no_form_id' }
  const endpoint = `https://formspree.io/f/${formId}`
  const html = buildEmailHtml({ ...lead, ip })
  const subject = `🔔 New Lead: ${lead.name}${lead.service ? ' · ' + lead.service : ''}`
  const payload = {
    // Special Formspree fields
    _subject: subject,
    _replyto: lead.email,
    _format: 'plain',
    // Visible fields
    'Full Name': lead.name,
    'Email': lead.email,
    'Phone': lead.phone || '—',
    'Service': lead.service || '—',
    'Message': lead.message,
    'Submitted At': lead.createdAt,
    'Lead ID': lead.id,
    'IP Address': ip,
    // Rich HTML branded email body (Formspree paid plans render this; free plans append it as text)
    _html: html,
    message: lead.message,
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
    })
    let data = null
    try { data = await res.json() } catch {}
    if (!res.ok) return { ok: false, status: res.status, error: data?.error || data?.errors || 'formspree_failed' }
    return { ok: true, data }
  } catch (e) {
    return { ok: false, error: e.message }
  }
}

export async function GET(request, { params }) {
  const path = params?.path || []
  const route = path.join('/')

  if (route === '' || route === 'health') {
    return NextResponse.json({ ok: true, service: 'Sultan HB Solutions API', time: new Date().toISOString(), email: !!process.env.FORMSPREE_FORM_ID })
  }

  if (route === 'admin/me') {
    if (!isAdmin()) return unauth()
    return NextResponse.json({ ok: true, username: process.env.ADMIN_USERNAME || 'admin' })
  }

  if (route === 'admin/leads') {
    if (!isAdmin()) return unauth()
    try {
      const db = await getDb()
      const { searchParams } = new URL(request.url)
      const status = searchParams.get('status')
      const q = searchParams.get('q')
      const filter = {}
      if (status && status !== 'all') filter.status = status
      if (q) {
        const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
        filter.$or = [{ name: rx }, { email: rx }, { phone: rx }, { service: rx }, { message: rx }]
      }
      const items = await db.collection('contacts').find(filter, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(500).toArray()
      return NextResponse.json({ items })
    } catch (e) {
      return NextResponse.json({ error: e.message }, { status: 500 })
    }
  }

  if (route === 'admin/stats') {
    if (!isAdmin()) return unauth()
    try {
      const db = await getDb()
      const col = db.collection('contacts')
      const [total, newCount, contacted, inProgress, completed] = await Promise.all([
        col.countDocuments({}),
        col.countDocuments({ status: 'new' }),
        col.countDocuments({ status: 'contacted' }),
        col.countDocuments({ status: 'in_progress' }),
        col.countDocuments({ status: 'completed' }),
      ])
      const since = new Date(); since.setDate(since.getDate() - 13)
      const recent = await col.find({ createdAt: { $gte: since.toISOString() } }, { projection: { createdAt: 1, _id: 0 } }).toArray()
      const days = {}
      for (let i = 0; i < 14; i++) {
        const d = new Date(); d.setDate(d.getDate() - (13 - i))
        const key = d.toISOString().slice(0, 10)
        days[key] = 0
      }
      for (const r of recent) {
        const key = (r.createdAt || '').slice(0, 10)
        if (days[key] !== undefined) days[key]++
      }
      const timeline = Object.entries(days).map(([d, c]) => ({ d, c }))
      const services = await col.aggregate([
        { $group: { _id: { $ifNull: ['$service', 'Unspecified'] }, count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]).toArray()
      return NextResponse.json({ total, new: newCount, contacted, inProgress, completed, timeline, services })
    } catch (e) {
      return NextResponse.json({ error: e.message }, { status: 500 })
    }
  }

  if (route === 'contacts') {
    try {
      const db = await getDb()
      const items = await db.collection('contacts').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray()
      return NextResponse.json({ items })
    } catch (e) {
      return NextResponse.json({ error: e.message }, { status: 500 })
    }
  }

  return NextResponse.json({ error: 'Not Found' }, { status: 404 })
}

export async function POST(request, { params }) {
  const path = params?.path || []
  const route = path.join('/')
  try {
    const body = await request.json().catch(() => ({}))

    if (route === 'admin/login') {
      const { username, password } = body || {}
      if (
        username === (process.env.ADMIN_USERNAME || 'admin') &&
        password === (process.env.ADMIN_PASSWORD || 'SultanHB@2025')
      ) {
        const res = NextResponse.json({ ok: true })
        res.cookies.set('shb_admin', process.env.ADMIN_TOKEN || 'sultanhb-admin-secret-2025', {
          httpOnly: true,
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
          sameSite: 'lax',
          secure: false,
        })
        return res
      }
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    if (route === 'admin/logout') {
      const res = NextResponse.json({ ok: true })
      res.cookies.set('shb_admin', '', { httpOnly: true, path: '/', maxAge: 0 })
      return res
    }

    if (route === 'contact') {
      const ip = getIp()
      const { name, email, phone, service, message, hp } = body || {}
      // Honeypot — silently accept and discard
      if (hp) return NextResponse.json({ ok: true, id: 'noop' })

      // Validation
      if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
        return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
      }
      if (String(message).length < 8) {
        return NextResponse.json({ error: 'Message too short' }, { status: 400 })
      }

      // Rate limiting per IP
      if (!rateLimit(ip)) {
        return NextResponse.json({ error: 'Too many submissions. Please wait a few minutes before trying again.' }, { status: 429 })
      }

      const db = await getDb()
      // Duplicate detection — same email + same message within last 5 minutes
      const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()
      const dup = await db.collection('contacts').findOne({
        email: String(email),
        message: String(message),
        createdAt: { $gte: fiveMinAgo },
      })
      if (dup) {
        return NextResponse.json({ ok: true, id: dup.id, duplicate: true })
      }

      const doc = {
        id: uuidv4(),
        name: String(name).slice(0, 200),
        email: String(email).slice(0, 200),
        phone: String(phone || '').slice(0, 60),
        service: String(service || '').slice(0, 200),
        message: String(message).slice(0, 5000),
        status: 'new',
        notes: '',
        ip,
        emailSent: false,
        emailError: null,
        createdAt: new Date().toISOString(),
      }
      await db.collection('contacts').insertOne(doc)

      // Forward to Formspree (non-blocking failure — lead is already in CRM)
      const send = await sendFormspree(doc, ip)
      try {
        await db.collection('contacts').updateOne(
          { id: doc.id },
          { $set: { emailSent: !!send.ok, emailError: send.ok ? null : (typeof send.error === 'string' ? send.error : JSON.stringify(send.error || send.reason || 'unknown')) } }
        )
      } catch {}

      return NextResponse.json({ ok: true, id: doc.id, emailSent: !!send.ok })
    }

    return NextResponse.json({ error: 'Not Found' }, { status: 404 })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function PATCH(request, { params }) {
  if (!isAdmin()) return unauth()
  const path = params?.path || []
  try {
    const body = await request.json().catch(() => ({}))
    if (path[0] === 'admin' && path[1] === 'leads' && path[2]) {
      const id = path[2]
      const update = {}
      if (body.status) update.status = body.status
      if (typeof body.notes === 'string') update.notes = body.notes
      if (!Object.keys(update).length) return NextResponse.json({ error: 'No fields' }, { status: 400 })
      update.updatedAt = new Date().toISOString()
      const db = await getDb()
      const r = await db.collection('contacts').updateOne({ id }, { $set: update })
      if (!r.matchedCount) return NextResponse.json({ error: 'Not Found' }, { status: 404 })
      return NextResponse.json({ ok: true })
    }
    return NextResponse.json({ error: 'Not Found' }, { status: 404 })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  if (!isAdmin()) return unauth()
  const path = params?.path || []
  if (path[0] === 'admin' && path[1] === 'leads' && path[2]) {
    try {
      const db = await getDb()
      const r = await db.collection('contacts').deleteOne({ id: path[2] })
      if (!r.deletedCount) return NextResponse.json({ error: 'Not Found' }, { status: 404 })
      return NextResponse.json({ ok: true })
    } catch (e) {
      return NextResponse.json({ error: e.message }, { status: 500 })
    }
  }
  return NextResponse.json({ error: 'Not Found' }, { status: 404 })
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}
