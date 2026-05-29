import PageShell from '@/components/site/PageShell'

export const metadata = { title: 'Privacy Policy | Sultan HB Solutions' }

export default function PrivacyPage() {
  const sections = [
    { t: 'Data Collection', d: 'We collect only the information you voluntarily provide through contact forms, email or WhatsApp interactions — such as name, email, phone number, business details and project requirements. We do not sell or rent your personal information to third parties.' },
    { t: 'Contact Forms', d: 'Information submitted through our contact forms is stored securely and used only to respond to your inquiry, deliver requested services, and improve our communication. We may follow up with related service information unless you opt out.' },
    { t: 'User Privacy', d: 'You retain full control of your data. You may request access, correction, or deletion of your personal information at any time by emailing sultanhbsolutions@gmail.com.' },
    { t: 'Security Measures', d: 'We implement industry-standard security measures including encrypted storage, restricted access, and regular security reviews to protect your information against unauthorized access.' },
    { t: 'Third-Party Tools', d: 'We may use trusted third-party tools (analytics, communication, marketplace APIs) strictly to operate and improve our services. These providers are bound by their own privacy and security policies.' },
    { t: 'Cookies Policy', d: 'Our website uses essential cookies and may use analytics cookies to understand visitor behavior and enhance site performance. You can disable cookies in your browser settings at any time.' },
  ]
  return (
    <PageShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold"><span className="text-white">Privacy </span><span className="text-gradient-gold">Policy</span></h1>
        <p className="mt-4 text-white/60">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        <div className="mt-10 space-y-6">
          {sections.map(s => (
            <div key={s.t} className="glass rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-[#FFD700]">{s.t}</h2>
              <p className="mt-2 text-white/70 leading-relaxed">{s.d}</p>
            </div>
          ))}
          <p className="text-white/60 text-sm">For any privacy-related questions, contact us at <a href="mailto:sultanhbsolutions@gmail.com" className="text-[#FFD700] hover:underline">sultanhbsolutions@gmail.com</a>.</p>
        </div>
      </section>
    </PageShell>
  )
}
