'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { format, addDays, isBefore, startOfToday } from 'date-fns'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import { Clock, User, MapPin, Phone, Mail, ChevronRight, Loader2 } from 'lucide-react'

const spring = { type: 'spring' as const, stiffness: 320, damping: 28 }
const TIME_SLOTS = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']

function formatSlotKey(date: Date, slot: string) {
  return `${format(date, 'yyyy-MM-dd')}_${slot}`
}

function ScheduleContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const sqft = searchParams.get('sqft') ?? ''
  const addOns = searchParams.get('addOns') ?? ''
  const frequency = searchParams.get('frequency') ?? 'none'
  const price = searchParams.get('price') ?? ''

  const [selectedDate, setSelectedDate] = useState<Date | undefined>()
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [bookedSlots, setBookedSlots] = useState<Set<string>>(new Set())
  const [step, setStep] = useState<'datetime' | 'info'>('datetime')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })

  const today = startOfToday()
  const minDate = addDays(today, 1)

  useEffect(() => {
    if (!selectedDate) return
    const fetchAvailability = async () => {
      const dateStr = format(selectedDate, 'yyyy-MM-dd')
      const { data } = await supabase
        .from('availability')
        .select('time_slot')
        .eq('date', dateStr)
        .eq('is_available', false)
      if (data) {
        setBookedSlots(new Set((data as { time_slot: string }[]).map(r => formatSlotKey(selectedDate, r.time_slot))))
      }
    }
    fetchAvailability()
  }, [selectedDate])

  const isSlotBooked = (slot: string) =>
    selectedDate ? bookedSlots.has(formatSlotKey(selectedDate, slot)) : false

  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Please select a date and time')
      return
    }
    if (!form.name || !form.email || !form.phone || !form.address) {
      toast.error('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      const addOnsList = addOns ? addOns.split(',').filter(Boolean) : []
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data, error } = await (supabase as any)
        .from('appointments')
        .insert({
          scheduled_date: format(selectedDate, 'yyyy-MM-dd'),
          scheduled_time: selectedTime,
          yard_sqft: sqft ? parseFloat(sqft) : null,
          services: addOnsList,
          price: price ? parseFloat(price) : 0,
          recurring_frequency: frequency,
          customer_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone,
          customer_address: form.address,
          status: 'scheduled',
        })
        .select('id')
        .single()

      if (error) throw error

      // Block the time slot
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any).from('availability').upsert({
        date: format(selectedDate, 'yyyy-MM-dd'),
        time_slot: selectedTime,
        is_available: false,
        appointment_id: data.id,
      }, { onConflict: 'date,time_slot' })

      // Queue reminder
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any).from('reminders').insert({
        appointment_id: data.id,
        reminder_type: '24h_before',
        status: 'pending',
      })

      router.push(`/confirmation?id=${data.id}&date=${format(selectedDate, 'yyyy-MM-dd')}&time=${encodeURIComponent(selectedTime)}&price=${price}&name=${encodeURIComponent(form.name)}`)
    } catch (err) {
      console.error(err)
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6">
        <div className="max-w-xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Step 2 of 3</p>
            <h1 className="text-3xl font-bold leading-tight mb-2">Pick your date & time</h1>
            {price && sqft && (
              <p className="text-muted-foreground">
                Booking for <span className="font-semibold text-foreground">{parseInt(sqft).toLocaleString()} sq ft</span> — <span className="font-semibold text-primary">${parseFloat(price).toFixed(2)}</span>
              </p>
            )}
          </div>

          {/* Progress steps */}
          <div className="flex items-center gap-2 mb-8">
            {(['datetime', 'info'] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                {i > 0 && <div className={`h-px flex-1 w-8 ${step === 'info' ? 'bg-primary' : 'bg-border'}`} />}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step === s || (s === 'datetime' && step === 'info') ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                  {i + 1}
                </div>
                <span className="text-xs font-medium text-muted-foreground hidden sm:block">
                  {s === 'datetime' ? 'Date & Time' : 'Your Info'}
                </span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 'datetime' && (
              <motion.div
                key="datetime"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={spring}
              >
                {/* Calendar */}
                <div className="rounded-2xl border border-border p-4 bg-white mb-6">
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={[{ before: minDate }]}
                  />
                </div>

                {/* Time slots */}
                <AnimatePresence>
                  {selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={spring}
                    >
                      <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        Available times for {format(selectedDate, 'MMMM d')}
                      </p>
                      <div className="grid grid-cols-3 gap-2 mb-6">
                        {TIME_SLOTS.map(slot => {
                          const booked = isSlotBooked(slot)
                          const active = selectedTime === slot
                          return (
                            <motion.button
                              key={slot}
                              disabled={booked}
                              onClick={() => setSelectedTime(slot)}
                              whileTap={{ scale: 0.97 }}
                              transition={spring}
                              className={`py-3 rounded-xl text-sm font-medium border-2 transition-colors ${
                                booked ? 'border-border bg-muted text-muted-foreground/40 cursor-not-allowed line-through'
                                  : active ? 'border-primary bg-primary text-white'
                                  : 'border-border bg-white hover:border-primary/40'
                              }`}
                            >
                              {booked ? '—' : slot}
                            </motion.button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep('info')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={spring}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-primary text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue to Your Info <ChevronRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}

            {step === 'info' && (
              <motion.div
                key="info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={spring}
                className="space-y-4"
              >
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{selectedDate && format(selectedDate, 'EEEE, MMMM d')}</p>
                    <p className="text-sm text-muted-foreground">{selectedTime}</p>
                  </div>
                  {price && <p className="ml-auto font-bold text-xl text-primary tabular-nums">${parseFloat(price).toFixed(2)}</p>}
                </div>

                {[
                  { key: 'name', label: 'Full Name', placeholder: 'Your name', icon: User, type: 'text' },
                  { key: 'email', label: 'Email', placeholder: 'your@email.com', icon: Mail, type: 'email' },
                  { key: 'phone', label: 'Phone', placeholder: '(555) 000-0000', icon: Phone, type: 'tel' },
                  { key: 'address', label: 'Service Address', placeholder: '123 Main St, Your City', icon: MapPin, type: 'text' },
                ].map(({ key, label, placeholder, icon: Icon, type }) => (
                  <div key={key}>
                    <label className="block text-sm font-medium mb-2">{label}</label>
                    <div className="flex items-center gap-3 border border-border rounded-xl px-4 py-3.5 focus-within:border-primary/50 bg-white">
                      <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                      <input
                        type={type}
                        value={form[key as keyof typeof form]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        placeholder={placeholder}
                        className="flex-1 outline-none bg-transparent text-sm min-w-0"
                      />
                    </div>
                  </div>
                ))}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep('datetime')}
                    className="flex-1 py-4 rounded-full border-2 border-border font-semibold text-sm hover:bg-muted transition-colors"
                  >
                    Back
                  </button>
                  <motion.button
                    onClick={handleSubmit}
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={spring}
                    className="flex-[2] flex items-center justify-center gap-2 py-4 rounded-full bg-primary text-white font-semibold disabled:opacity-60"
                  >
                    {loading ? 'Booking...' : 'Confirm Booking'}
                    {!loading && <ChevronRight className="w-4 h-4" />}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function SchedulePage() {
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
      <ScheduleContent />
    </Suspense>
  )
}
