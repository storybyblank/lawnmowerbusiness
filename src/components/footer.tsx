import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,184,28,0.15)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="mb-4">
            <p className="font-black text-white text-xl tracking-tight">King K&apos;s</p>
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: '#FFB81C' }}>C and L LLC</p>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Real lawn care from someone in your community. Straight prices, real work, no games. Book in 60 seconds.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#FFB81C', letterSpacing: '0.18em' }}>Quick Links</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/quote" className="transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>Get a Price</Link></li>
            <li><Link href="/portfolio" className="transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>See Our Work</Link></li>
            <li><Link href="/schedule" className="transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>Book a Cut</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#FFB81C', letterSpacing: '0.18em' }}>Reach Out</p>
          <ul className="space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" style={{ color: '#FFB81C' }} /> (555) 123-4567</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" style={{ color: '#FFB81C' }} /> kingk@clandllc.com</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" style={{ color: '#FFB81C' }} /> Serving your neighborhood</li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-xs flex justify-between items-center" style={{ color: 'rgba(255,255,255,0.3)' }}>
          <span>© 2026 King K&apos;s C and L LLC. All rights reserved.</span>
          <Link href="/admin/dashboard" className="hover:text-white transition-colors">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
