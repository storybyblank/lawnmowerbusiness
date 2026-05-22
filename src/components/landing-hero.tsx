'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'

const spring = { type: 'spring' as const, stiffness: 320, damping: 28 }
const LOOP_AT = 6 // seconds

function AnimatedWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ ...spring, delay: delay + i * 0.06 }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

export default function LandingHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const handleTimeUpdate = () => {
      if (video.currentTime >= LOOP_AT) {
        video.currentTime = 0
        video.play()
      }
    }
    video.addEventListener('timeupdate', handleTimeUpdate)
    return () => video.removeEventListener('timeupdate', handleTimeUpdate)
  }, [])

  return (
    <section className="relative overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Full-bleed background video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.45 }}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay so text stays readable */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.75) 60%, rgba(10,10,10,0.95) 100%)' }} />

      {/* Gold glow blobs */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full opacity-15 blur-3xl" style={{ background: 'radial-gradient(circle, #FFB81C 0%, transparent 70%)' }} />
      {/* Diagonal street-line texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '24px 24px' }} />
      {/* Bold vertical accent bar */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-1" style={{ background: 'linear-gradient(to bottom, transparent, #FFB81C, transparent)' }} />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 flex flex-col items-center text-center">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.05 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8 border"
          style={{ background: 'rgba(255,184,28,0.12)', borderColor: 'rgba(255,184,28,0.35)', color: '#FFB81C' }}
        >
          <Star className="w-3.5 h-3.5 fill-current" />
          4.9 stars from real people in your neighborhood
        </motion.div>

        <h1 className="leading-none text-white max-w-4xl mb-6"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(4.5rem, 14vw, 11rem)", letterSpacing: "0.02em" }}>
          <AnimatedWords text="We cut it right." delay={0.1} />
          {' '}
          <span style={{ color: '#FFB81C' }}>
            <AnimatedWords text="Every single time." delay={0.32} />
          </span>
        </h1>
        {/* Gold accent line under headline */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ ...spring, delay: 0.65 }}
          className="h-1 w-24 rounded-full mb-8"
          style={{ background: '#FFB81C', transformOrigin: 'left' }}
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.5 }}
          className="text-lg max-w-xl mb-10 leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.65)' }}
        >
          Tell us how big your yard is and we&apos;ll give you a real price — right now.
          No phone tag. No runaround. Just book it and we handle the rest.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.22 }}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-sm sm:max-w-none sm:w-auto"
        >
          <motion.div whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }} transition={spring}>
            <Link
              href="/quote"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all"
              style={{ background: '#FFB81C', color: '#0a0a0a', boxShadow: '0 8px 32px rgba(255,184,28,0.35)' }}
            >
              See My Real Price
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }} transition={spring}>
            <Link
              href="/portfolio"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all"
              style={{ border: '2px solid rgba(255,255,255,0.2)', color: '#fff' }}
            >
              See Our Work
            </Link>
          </motion.div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.38, duration: 0.4 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-xs"
          style={{ color: 'rgba(255,255,255,0.45)' }}
        >
          {['Starting at $25', 'Book same day', 'No card needed upfront', 'Free text reminders'].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#FFB81C' }} />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
