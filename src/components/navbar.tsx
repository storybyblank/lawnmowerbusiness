'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = [
  { href: '/quote', label: 'Get a Price' },
  { href: '/portfolio', label: 'Our Work' },
  { href: '/schedule', label: 'Book a Cut' },
]

const spring = { type: 'spring' as const, stiffness: 320, damping: 28 }

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm border-b" style={{ background: 'rgba(10,10,10,0.95)', borderColor: 'rgba(255,184,28,0.15)' }}>
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <Image
            src="/logo2.png"
            alt="King K's C&L LLC"
            width={80}
            height={80}
            className="object-contain"
            style={{ filter: 'drop-shadow(0 2px 12px rgba(255,184,28,0.50)) brightness(1.1)' }}
            priority
          />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                pathname === href
                  ? 'text-white bg-white/10'
                  : 'text-white/60 hover:text-white hover:bg-white/8'
              }`}
            >
              {label}
            </Link>
          ))}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={spring}>
            <Link
              href="/schedule"
              className="ml-3 px-5 py-2 rounded-full text-sm font-bold transition-all"
              style={{ background: '#FFB81C', color: '#0a0a0a' }}
            >
              Book a Cut
            </Link>
          </motion.div>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg transition-colors text-white hover:bg-white/10"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={spring}
            className="md:hidden border-t overflow-hidden"
            style={{ background: '#0a0a0a', borderColor: 'rgba(255,184,28,0.15)' }}
          >
            <div className="px-4 pb-4 pt-2 flex flex-col gap-1">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="py-3 px-4 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/8 transition-colors"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/schedule"
                onClick={() => setOpen(false)}
                className="mt-2 py-3 px-4 rounded-xl text-sm font-bold text-center"
                style={{ background: '#FFB81C', color: '#0a0a0a' }}
              >
                Book a Cut
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
