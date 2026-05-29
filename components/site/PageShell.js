import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'
import AnimatedBackground from './AnimatedBackground'

export default function PageShell({ children }) {
  return (
    <div className="relative min-h-screen text-white">
      <AnimatedBackground />
      <Navbar />
      <main className="pt-28">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
