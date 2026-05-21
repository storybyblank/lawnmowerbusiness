'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { calculatePrice, ADD_ONS, RECURRING_DISCOUNTS, YARD_COMPARISONS, getTier, type AddOnKey, type RecurringFrequency } from '@/lib/pricing'
import { ArrowRight, Minus, Plus, Info } from 'lucide-react'

const spring = { type: 'spring' as const, stiffness: 320, damping: 28 }

export default function QuotePage() {
  const router = useRouter()
  const [mode, setMode] = useState<'dimensions' | 'sqft'>('dimensions')
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [sqftDirect, setSqftDirect] = useState('')
  const [addOns, setAddOns] = useState<AddOnKey[]>([])
  const [frequency, setFrequency] = useState<RecurringFrequency>('none')

  const sqft = mode === 'dimensions'
    ? (parseFloat(length) || 0) * (parseFloat(width) || 0)
    : parseFloat(sqftDirect) || 0

  const hasSize = sqft > 0
  const result = hasSize ? calculatePrice(sqft, addOns, frequency) : null
  const tier = hasSize ? getTier(sqft) : null

  const toggleAddOn = useCallback((key: AddOnKey) => {
    setAddOns(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key])
  }, [])

  const handleSchedule = () => {
    const params = new URLSearchParams({
      sqft: String(Math.round(sqft)),
      addOns: addOns.join(','),
      frequency,
      price: String(result?.total ?? 0),
    })
    router.push(`/schedule?${params.toString()}`)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Step 1 of 3</p>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">Get your instant quote</h1>
            <p className="text-muted-foreground">Enter your yard size. Price updates in real time.</p>
          </div>

          {/* Input mode toggle */}
          <div className="flex rounded-xl border border-border overflow-hidden mb-8">
            {(['dimensions', 'sqft'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 text-sm font-medium transition-colors ${mode === m ? 'bg-primary text-white' : 'bg-white text-muted-foreground hover:bg-muted'}`}
              >
                {m === 'dimensions' ? 'Length × Width' : 'Enter Sq Footage'}
              </button>
            ))}
          </div>

          {/* Measurement inputs */}
          <div className="mb-8">
            {mode === 'dimensions' ? (
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Length (ft)', value: length, set: setLength },
                  { label: 'Width (ft)', value: width, set: setWidth },
                ].map(({ label, value, set }) => (
                  <div key={label}>
                    <label className="block text-sm font-medium mb-2">{label}</label>
                    <div className="flex items-center gap-2 border border-border rounded-xl px-4 py-3 focus-within:border-primary/50 bg-white">
                      <button onClick={() => set(v => String(Math.max(0, (parseFloat(v) || 0) - 5)))} className="p-0.5 rounded hover:bg-muted transition-colors">
                        <Minus className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <input
                        type="number"
                        inputMode="numeric"
                        value={value}
                        onChange={e => set(e.target.value)}
                        placeholder="0"
                        className="flex-1 text-center text-lg font-semibold outline-none bg-transparent min-w-0"
                      />
                      <button onClick={() => set(v => String((parseFloat(v) || 0) + 5))} className="p-0.5 rounded hover:bg-muted transition-colors">
                        <Plus className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium mb-2">Square Footage</label>
                <div className="flex items-center gap-2 border border-border rounded-xl px-4 py-3 focus-within:border-primary/50 bg-white">
                  <input
                    type="number"
                    inputMode="numeric"
                    value={sqftDirect}
                    onChange={e => setSqftDirect(e.target.value)}
                    placeholder="e.g. 3500"
                    className="flex-1 text-lg font-semibold outline-none bg-transparent"
                  />
                  <span className="text-sm text-muted-foreground">sq ft</span>
                </div>
              </div>
            )}

            {/* Sq ft display */}
            <AnimatePresence>
              {hasSize && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={spring}
                  className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20"
                >
                  <p className="text-sm text-primary font-medium">
                    Your yard: <span className="font-bold tabular-nums">{Math.round(sqft).toLocaleString()} sq ft</span>
                    {tier && <span className="font-normal text-muted-foreground ml-2">— {YARD_COMPARISONS[tier.label]}</span>}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Add-ons */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Optional Add-ons</h2>
            <div className="grid grid-cols-2 gap-3">
              {(Object.entries(ADD_ONS) as [AddOnKey, { label: string; price: number }][]).map(([key, { label, price }]) => {
                const active = addOns.includes(key)
                return (
                  <motion.button
                    key={key}
                    onClick={() => toggleAddOn(key)}
                    whileTap={{ scale: 0.97 }}
                    transition={spring}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 text-left transition-colors ${active ? 'border-primary bg-primary/5' : 'border-border bg-white hover:border-primary/30'}`}
                  >
                    <span className="text-sm font-medium">{label}</span>
                    <span className={`text-sm font-semibold tabular-nums ${active ? 'text-primary' : 'text-muted-foreground'}`}>+${price}</span>
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Recurring frequency */}
          <div className="mb-10">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Service Frequency</h2>
            <div className="grid grid-cols-2 gap-3">
              {(Object.entries(RECURRING_DISCOUNTS) as [RecurringFrequency, number][]).map(([key, rate]) => (
                <motion.button
                  key={key}
                  onClick={() => setFrequency(key)}
                  whileTap={{ scale: 0.97 }}
                  transition={spring}
                  className={`p-4 rounded-xl border-2 text-left transition-colors ${frequency === key ? 'border-primary bg-primary/5' : 'border-border bg-white hover:border-primary/30'}`}
                >
                  <p className="text-sm font-semibold capitalize">{key === 'none' ? 'One-time' : key}</p>
                  {rate > 0 && <p className="text-xs text-primary font-medium mt-0.5">Save {(rate * 100).toFixed(0)}%</p>}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Price summary */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={spring}
                className="sticky bottom-4 p-6 rounded-2xl bg-white border-2 border-primary shadow-xl shadow-primary/10"
              >
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Base price ({tier?.label})</span>
                    <span className="font-medium tabular-nums">${result.basePrice}</span>
                  </div>
                  {result.addOnsTotal > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Add-ons</span>
                      <span className="font-medium tabular-nums">+${result.addOnsTotal}</span>
                    </div>
                  )}
                  {result.discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-primary">
                      <span>Recurring discount</span>
                      <span className="font-medium tabular-nums">−${result.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-border flex justify-between">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-2xl tabular-nums text-primary">${result.total.toFixed(2)}</span>
                  </div>
                </div>

                <motion.button
                  onClick={handleSchedule}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={spring}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-primary text-white font-semibold text-base"
                >
                  Schedule This Service
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                {frequency !== 'none' && (
                  <p className="text-xs text-center text-muted-foreground mt-3 flex items-center justify-center gap-1">
                    <Info className="w-3.5 h-3.5" />
                    Recurring discount applied automatically each visit
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!hasSize && (
            <div className="text-center py-8 text-muted-foreground text-sm">
              Enter your yard size above to see your price
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
