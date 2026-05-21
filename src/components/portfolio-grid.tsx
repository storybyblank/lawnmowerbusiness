'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Star, X, ChevronRight, MapPin } from 'lucide-react'
import type { PortfolioJob } from '@/lib/types'

const spring = { type: 'spring' as const, stiffness: 320, damping: 28 }

const FILTERS = [
  { key: null, label: 'All Yards' },
  { key: 'small', label: 'Small (<2k sq ft)' },
  { key: 'medium', label: 'Medium (2–5k)' },
  { key: 'large', label: 'Large (5–10k)' },
  { key: 'xlarge', label: 'XL (10k+)' },
] as const

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? 'fill-accent text-accent' : 'fill-muted text-muted-foreground'}`} />
      ))}
    </div>
  )
}

function PortfolioModal({ job, onClose }: { job: PortfolioJob; onClose: () => void }) {
  const [showBefore, setShowBefore] = useState(false)
  const imgSrc = showBefore ? (job.before_image_url ?? job.image_url) : (job.after_image_url ?? job.image_url)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={spring}
        onClick={e => e.stopPropagation()}
        className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Image */}
        <div className="relative h-64 sm:h-72 bg-muted">
          {imgSrc && (
            <Image src={imgSrc} alt="Lawn job" fill className="object-cover" unoptimized />
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          {job.before_image_url && (
            <div className="absolute bottom-3 left-3 flex rounded-full overflow-hidden border border-white/20 text-xs font-medium">
              <button onClick={() => setShowBefore(false)} className={`px-3 py-1.5 transition-colors ${!showBefore ? 'bg-white text-foreground' : 'bg-black/50 text-white'}`}>After</button>
              <button onClick={() => setShowBefore(true)} className={`px-3 py-1.5 transition-colors ${showBefore ? 'bg-white text-foreground' : 'bg-black/50 text-white'}`}>Before</button>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="font-semibold capitalize">{job.yard_size} yard</p>
              {job.yard_sqft && <p className="text-sm text-muted-foreground tabular-nums">{job.yard_sqft.toLocaleString()} sq ft</p>}
            </div>
            <div className="text-right">
              {job.price && <p className="font-bold text-xl text-primary tabular-nums">${job.price}</p>}
              {job.location && (
                <p className="text-xs text-muted-foreground flex items-center justify-end gap-1 mt-0.5">
                  <MapPin className="w-3 h-3" />{job.location}
                </p>
              )}
            </div>
          </div>

          {job.services_done && Array.isArray(job.services_done) && job.services_done.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {(job.services_done as string[]).map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{s}</span>
              ))}
            </div>
          )}

          {job.testimonial && (
            <div className="p-4 rounded-xl bg-muted/60 mb-4">
              {job.rating && <StarRating rating={job.rating} />}
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">"{job.testimonial}"</p>
              {job.customer_name && <p className="text-xs font-medium mt-2">— {job.customer_name}</p>}
            </div>
          )}

          <Link
            href="/schedule"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-primary text-white font-semibold text-sm"
          >
            Book a Similar Service <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function PortfolioGrid({ jobs }: { jobs: PortfolioJob[] }) {
  const [filter, setFilter] = useState<string | null>(null)
  const [selected, setSelected] = useState<PortfolioJob | null>(null)

  const filtered = filter ? jobs.filter(j => j.yard_size === filter) : jobs

  return (
    <>
      {/* Filter bar */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-none">
        {FILTERS.map(({ key, label }) => (
          <motion.button
            key={String(key)}
            onClick={() => setFilter(key)}
            whileTap={{ scale: 0.97 }}
            transition={spring}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${filter === key ? 'bg-primary text-white border-primary' : 'bg-white text-muted-foreground border-border hover:border-primary/40'}`}
          >
            {label}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-4xl mb-4">🌱</p>
          <p className="font-medium">No portfolio items yet for this size</p>
          <p className="text-sm mt-1">Check back soon — we add new photos after every job!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelected(job)}
              className="cursor-pointer group rounded-2xl overflow-hidden border border-border bg-white hover:shadow-md transition-shadow"
            >
              <div className="relative h-52 bg-muted overflow-hidden">
                {job.image_url && (
                  <Image
                    src={job.image_url}
                    alt={`${job.yard_size} yard`}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    unoptimized
                  />
                )}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-xs font-semibold capitalize text-foreground">
                  {job.yard_size}
                </div>
                {job.before_image_url && (
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-primary/90 text-white text-xs font-medium">Before/After</div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    {job.yard_sqft && <p className="text-xs text-muted-foreground tabular-nums">{job.yard_sqft.toLocaleString()} sq ft</p>}
                    {job.location && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />{job.location}
                      </p>
                    )}
                  </div>
                  {job.price && <p className="font-bold text-primary tabular-nums">${job.price}</p>}
                </div>
                {job.rating && <StarRating rating={job.rating} />}
                {job.testimonial && (
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">"{job.testimonial}"</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {selected && <PortfolioModal job={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  )
}
