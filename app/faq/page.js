'use client'
import PageShell from '@/components/site/PageShell'
import { Reveal, SectionLabel } from '@/components/site/Section'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const faqs = [
  { q: 'How long does account setup take?', a: 'Most ecommerce account setups complete within 3–10 business days depending on the marketplace and verification requirements. Premium clients receive priority processing.' },
  { q: 'Do you provide UK & USA business support?', a: 'Yes. We offer full UK LTD and USA LLC formation along with bank account assistance, registered agent services, EIN, and ongoing compliance.' },
  { q: 'What ecommerce platforms do you support?', a: 'Amazon, eBay, Walmart, Shopify, Etsy, and other major global marketplaces. Our team has deep expertise across all major seller central environments.' },
  { q: 'Do you offer warehousing solutions?', a: 'Yes — premium UK and USA warehousing with FBA prep, labeling, inventory management and international forwarding services.' },
  { q: 'How can I contact support?', a: 'WhatsApp +92 346 8586109, email sultanhbsolutions@gmail.com, or via the website contact form for a guaranteed fast response.' },
  { q: 'Are your services secure and professional?', a: 'Every engagement follows strict confidentiality protocols, verified processes and full compliance standards. Your data and accounts are always protected.' },
  { q: 'Do you help with ecommerce automation?', a: 'Yes — we deliver proven automation systems for listings, inventory, customer service and full store operations.' },
]

export default function FAQPage() {
  return (
    <PageShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <Reveal>
          <div className="text-center">
            <SectionLabel>FAQ</SectionLabel>
            <h1 className="mt-5 text-5xl sm:text-6xl font-extrabold leading-tight">
              <span className="text-white">Frequently Asked </span>
              <span className="text-gradient-gold">Questions</span>
            </h1>
            <p className="mt-5 text-white/65 text-lg">Everything you need to know about working with Sultan HB Solutions.</p>
          </div>
        </Reveal>
        <Reveal>
          <Accordion type="single" collapsible className="mt-12 glass-strong rounded-2xl divide-y divide-white/5 px-2">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-0">
                <AccordionTrigger className="px-5 py-5 text-left text-white hover:no-underline hover:text-[#FFD700] text-base font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="px-5 pb-5 text-white/65 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>
    </PageShell>
  )
}
