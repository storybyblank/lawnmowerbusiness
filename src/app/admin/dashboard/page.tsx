'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { format, parseISO, isToday, isTomorrow, isPast } from 'date-fns'
import { supabase } from '@/lib/supabase'
import type { Appointment } from '@/lib/types'
import { CheckCircle2, Clock, DollarSign, Calendar, MapPin, Phone, Leaf, Loader2, TrendingUp, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

const spring = { type: 'spring' as const, stiffness: 320, damping: 28 }

const STATUS_STYLES = {
  scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
  completed: 'bg-green-50 text-green-700 border-green-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
}

function formatDate(dateStr: string) {
  const d = parseISO(dateStr)
  if (isToday(d)) return 'Today'
  if (isTomorrow(d)) return 'Tomorrow'
  return format(d, 'MMM d')
}

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'today' | 'upcoming'>('today')

  const fetchAppointments = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('scheduled_date', { ascending: true })
      .order('scheduled_time', { ascending: true })
    if (error) {
      toast.error('Failed to load appointments')
    } else {
      setAppointments((data ?? []) as Appointment[])
    }
    setLoading(false)
  }

  useEffect(() => { fetchAppointments() }, [])

  const markComplete = async (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from('appointments')
      .update({ status: 'completed', completed_at: new Date().toISOString() })
      .eq('id', id)
    if (error) {
      toast.error('Failed to update appointment')
    } else {
      toast.success('Marked as complete!')
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'completed' as const, completed_at: new Date().toISOString() } : a))
    }
  }

  const markCancelled = async (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', id)
    if (error) {
      toast.error('Failed to cancel')
    } else {
      toast.success('Appointment cancelled')
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' as const } : a))
    }
  }

  const today = format(new Date(), 'yyyy-MM-dd')

  const filtered = appointments.filter(a => {
    if (filter === 'today') return a.scheduled_date === today
    if (filter === 'upcoming') return a.scheduled_date >= today && a.status === 'scheduled'
    return true
  })

  const stats = {
    todayRevenue: appointments
      .filter(a => a.scheduled_date === today && a.status !== 'cancelled')
      .reduce((s, a) => s + (a.price ?? 0), 0),
    monthRevenue: appointments
      .filter(a => a.scheduled_date.startsWith(format(new Date(), 'yyyy-MM')) && a.status !== 'cancelled')
      .reduce((s, a) => s + (a.price ?? 0), 0),
    totalCompleted: appointments.filter(a => a.status === 'completed').length,
    todayJobs: appointments.filter(a => a.scheduled_date === today).length,
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-accent-foreground" />
            </div>
            <div>
              <p className="font-bold text-sm">King K&apos;s Admin</p>
              <p className="text-xs text-muted-foreground">{format(new Date(), 'EEEE, MMMM d')}</p>
            </div>
          </div>
          <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">← Public site</Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Today's Revenue", value: `$${stats.todayRevenue}`, icon: DollarSign, sub: "scheduled" },
            { label: "This Month", value: `$${stats.monthRevenue}`, icon: TrendingUp, sub: "total" },
            { label: "Today's Jobs", value: String(stats.todayJobs), icon: Calendar, sub: "appointments" },
            { label: "Completed", value: String(stats.totalCompleted), icon: CheckCircle2, sub: "all time" },
          ].map(({ label, value, icon: Icon, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: i * 0.04 }}
              className="bg-white rounded-2xl border border-border p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-muted-foreground font-medium">{label}</p>
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
              </div>
              <p className="text-2xl font-bold tabular-nums">{value}</p>
              <p className="text-xs text-muted-foreground mt-1">{sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {(['today', 'upcoming', 'all'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${filter === f ? 'bg-primary text-white' : 'bg-white border border-border text-muted-foreground hover:border-primary/40'}`}
            >
              {f === 'today' ? "Today's Jobs" : f === 'upcoming' ? 'Upcoming' : 'All Appointments'}
            </button>
          ))}
        </div>

        {/* Appointments list */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-border">
            <Calendar className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium text-muted-foreground">No appointments</p>
            <p className="text-sm text-muted-foreground mt-1">
              {filter === 'today' ? 'No jobs scheduled for today' : 'Nothing to show here'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((appt, i) => (
              <motion.div
                key={appt.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: i * 0.04 }}
                className="bg-white rounded-2xl border border-border p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <div className="flex items-center gap-1.5 text-sm font-semibold">
                      <Calendar className="w-4 h-4 text-primary" />
                      {formatDate(appt.scheduled_date)}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      {appt.scheduled_time}
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${STATUS_STYLES[appt.status]}`}>
                      {appt.status}
                    </span>
                    {appt.recurring_frequency !== 'none' && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 capitalize">
                        {appt.recurring_frequency}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {appt.customer_name && (
                      <p className="text-sm font-medium">{appt.customer_name}</p>
                    )}
                    {appt.customer_phone && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5" />{appt.customer_phone}
                      </p>
                    )}
                    {appt.customer_address && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5 sm:col-span-2">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />{appt.customer_address}
                      </p>
                    )}
                    {appt.yard_sqft && (
                      <p className="text-xs text-muted-foreground tabular-nums">{appt.yard_sqft.toLocaleString()} sq ft</p>
                    )}
                  </div>

                  {appt.services && Array.isArray(appt.services) && appt.services.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {(appt.services as string[]).map((s: string) => (
                        <span key={s} className="px-2 py-0.5 rounded-full bg-muted text-xs text-muted-foreground">{s}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
                  <p className="text-xl font-bold text-primary tabular-nums">${appt.price.toFixed(2)}</p>
                  {appt.status === 'scheduled' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => markComplete(appt.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-white text-xs font-medium hover:bg-primary/90 transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Done
                      </button>
                      <button
                        onClick={() => markCancelled(appt.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-200 text-red-600 text-xs font-medium hover:bg-red-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Quick links */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/admin/portfolio" className="p-5 rounded-2xl border border-border bg-white hover:border-primary/40 transition-colors flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Manage Portfolio</p>
              <p className="text-xs text-muted-foreground">Add before/after photos</p>
            </div>
          </Link>
          <Link href="/admin/settings" className="p-5 rounded-2xl border border-border bg-white hover:border-primary/40 transition-colors flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Settings</p>
              <p className="text-xs text-muted-foreground">Pricing, availability, services</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  )
}
