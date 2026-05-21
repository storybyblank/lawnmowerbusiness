'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { CheckCircle2, Calendar, Clock, DollarSign, MessageSquare, ArrowRight, Loader2 } from 'lucide-react'

const spring = { type: 'spring' as const, stiffness: 320, damping: 28 }

function buildGoogleCalendarUrl(date: string, time: string, address: string) {
  const dateObj = parseISO(date)
  const [timePart, ampm] = time.split(' ')
  const [hours, minutes] = timePart.split(':').map(Number)
  const hour24 = ampm === 'PM' && hours !== 12 ? hours + 12 : ampm === 'AM' && hours === 12 ? 0 : hours

  const start = new Date(dateObj)
  start.setHours(hour24, minutes, 0)
  const end = new Date(start)
  end.setHours(hour24 + 1)

  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'GreenCut Lawn Service',
    dates: `${fmt(start)}/${fmt(end)}`,
    details: 'Your lawn care service from GreenCut. We\'ll text you 24h before. Questions? Call (555) 123-4567',
    location: address,
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function ConfirmationContent() {
  const params = useSearchParams()
  const date = params.get('date') ?? ''
  const time = decodeURIComponent(params.get('time') ?? '')
  const price = params.get('price') ?? ''
  const name = decodeURIComponent(params.get('name') ?? '')

  const formattedDate = date ? format(parseISO(date), 'EEEE, MMMM d, yyyy') : ''
  const calendarUrl = date && time ? buildGoogleCalendarUrl(date, time, 'Your address') : '#'

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6">
        <div className="max-w-lg mx-auto">
          {/* Success animation */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...spring, delay: 0.05 }}
            className="flex justify-center mb-6"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.1 }}
            className="text-center mb-10"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Step 3 of 3</p>
            <h1 className="text-3xl font-bold mb-2">You're all set{name ? `, ${name.split(' ')[0]}` : ''}!</h1>
            <p className="text-muted-foreground">Your lawn service is booked. We'll see you then!</p>
          </motion.div>

          {/* Appointment card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.15 }}
            className="p-6 rounded-2xl border-2 border-primary/20 bg-white mb-6"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">Appointment Details</p>
            <div className="space-y-3">
              {formattedDate && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="font-semibold">{formattedDate}</p>
                  </div>
                </div>
              )}
              {time && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Time</p>
                    <p className="font-semibold">{time}</p>
                  </div>
                </div>
              )}
              {price && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <DollarSign className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total Price</p>
                    <p className="font-bold text-xl text-primary tabular-nums">${parseFloat(price).toFixed(2)}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Reminder info */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.2 }}
            className="p-4 rounded-xl bg-muted/60 mb-6 flex items-start gap-3"
          >
            <MessageSquare className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium mb-1">We'll remind you!</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You'll get a text message 24 hours before your appointment. After we finish, we'll follow up to make sure everything looks great.
              </p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.25 }}
            className="flex flex-col gap-3"
          >
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Add to Google Calendar
            </a>
            <Link
              href="/"
              className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-muted text-foreground font-semibold hover:bg-muted/80 transition-colors"
            >
              Back to Home
            </Link>
          </motion.div>

          {/* What to expect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-8 p-5 rounded-xl border border-border"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">What to expect</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                'We\'ll text you 24 hours before your appointment',
                'Make sure the yard is accessible and gates are unlocked',
                'Service takes 45–90 min depending on yard size',
                'After we\'re done, you\'ll get a follow-up text to confirm quality',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  )
}
