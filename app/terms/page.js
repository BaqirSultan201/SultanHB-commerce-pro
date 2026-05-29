import PageShell from '@/components/site/PageShell'

export const metadata = { title: 'Terms & Conditions | Sultan HB Solutions' }

export default function TermsPage() {
  const sections = [
    { t: 'Service Terms', d: 'By engaging Sultan HB Solutions, you agree to use our services lawfully and in accordance with all applicable marketplace policies and international regulations. We reserve the right to refuse service in cases of policy or compliance violations.' },
    { t: 'Payment Terms', d: 'Services are billed as agreed in the project scope. Payments are due upon agreement unless otherwise stated. We accept international payment methods. Late payments may result in service suspension.' },
    { t: 'User Responsibilities', d: 'Clients are responsible for providing accurate information, valid documentation, and timely communication. Sultan HB Solutions is not liable for delays or rejections caused by inaccurate client-supplied information.' },
    { t: 'Refund Limitations', d: 'Due to the bespoke nature of our services and third-party fees involved, refunds are limited and assessed case-by-case. Refund eligibility is specified in each service agreement.' },
    { t: 'Intellectual Property', d: 'All content, branding, processes, and proprietary materials produced by Sultan HB Solutions remain our intellectual property unless explicitly transferred in writing.' },
    { t: 'Limitation of Liability', d: 'Sultan HB Solutions is not liable for indirect, incidental or consequential damages arising from the use of our services or third-party platforms.' },
    { t: 'Contact Information', d: 'For any concerns or inquiries about these terms, contact sultanhbsolutions@gmail.com or +92 346 8586109.' },
  ]
  return (
    <PageShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold"><span className="text-white">Terms & </span><span className="text-gradient-gold">Conditions</span></h1>
        <p className="mt-4 text-white/60">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        <div className="mt-10 space-y-6">
          {sections.map(s => (
            <div key={s.t} className="glass rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-[#FFD700]">{s.t}</h2>
              <p className="mt-2 text-white/70 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
