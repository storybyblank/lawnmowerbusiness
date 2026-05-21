import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import LandingHero from '@/components/landing-hero'
import { CheckCircle2, Star, Clock, DollarSign, Calendar, Repeat } from 'lucide-react'

const STEPS = [
  { icon: DollarSign, title: 'See Your Real Price', desc: "Put in your yard size and your price pops up right then. No calling around. No waiting. What you see is what you pay." },
  { icon: Calendar, title: 'Pick Your Day', desc: "Choose a date and time that works for you. Morning or afternoon, we got slots open. Book it from your phone in about 60 seconds." },
  { icon: CheckCircle2, title: 'We Slide Through', desc: "We'll hit you with a text the day before so you're ready. Show up, handle business, and check in with you after to make sure everything looks right." },
]

const PRICING = [
  { size: 'Small', sqft: 'Up to 2,000 sq ft', price: '$25', tag: null },
  { size: 'Medium', sqft: '2,000 – 5,000 sq ft', price: '$40', tag: 'Most Popular' },
  { size: 'Large', sqft: '5,000 – 10,000 sq ft', price: '$60', tag: null },
  { size: 'XL', sqft: '10,000+ sq ft', price: '$85', tag: null },
]

const TESTIMONIALS = [
  { name: 'Marcus T.', neighborhood: 'Eastside', stars: 5, text: "They came through fast and my yard was looking right. Booked again the same week. Couldn't find a better price in my area." },
  { name: 'Tonya W.', neighborhood: 'Southpark', stars: 5, text: "My yard was embarrassing. Now it looks better than everybody else on the block. Easy to book and they didn't give me any runaround." },
  { name: 'DeShawn F.', neighborhood: 'Westfield', stars: 5, text: "Big yard and they handled it like it was nothing. On time, clean, professional. This is my guy every week now." },
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        <LandingHero />

        {/* Social proof bar — gold background */}
        <div style={{ background: '#FFB81C' }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-center gap-6 text-sm font-bold" style={{ color: '#0a0a0a' }}>
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-current" /> 4.9 stars — real customers</span>
            <span className="hidden sm:block opacity-30">|</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> 500+ yards cut right</span>
            <span className="hidden sm:block opacity-30">|</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Book same day</span>
            <span className="hidden sm:block opacity-30">|</span>
            <span className="flex items-center gap-1.5"><Repeat className="w-4 h-4" /> Weekly saves you 10%</span>
          </div>
        </div>

        {/* How it works — black bg */}
        <section className="py-20 px-4 sm:px-6" style={{ background: '#0a0a0a' }}>
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-center mb-3" style={{ color: '#FFB81C', letterSpacing: '0.2em' }}>How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14 leading-tight text-white">It&apos;s as simple as 1, 2, 3</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={title}
                  className="flex flex-col gap-5 p-8 rounded-2xl border transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,184,28,0.2)' }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-black text-lg"
                      style={{ background: '#FFB81C', color: '#0a0a0a' }}
                    >
                      {i + 1}
                    </div>
                    <Icon className="w-5 h-5" style={{ color: '#FFB81C' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing — white bg, bold cards */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-center mb-3" style={{ color: '#FFB81C', letterSpacing: '0.2em' }}>Straight up pricing</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-3 leading-tight">The price you see is what you pay. Period.</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">No hidden charges. No surprise fees when we pull up. We show you everything before you book a thing.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PRICING.map(({ size, sqft, price, tag }) => (
                <div
                  key={size}
                  className="relative flex flex-col items-center text-center p-6 rounded-2xl transition-all"
                  style={tag
                    ? { background: '#0a0a0a', border: '2px solid #FFB81C' }
                    : { background: '#f8f8f8', border: '2px solid #e5e5e5' }}
                >
                  {tag && (
                    <span className="absolute -top-3 px-3 py-0.5 rounded-full text-xs font-bold" style={{ background: '#FFB81C', color: '#0a0a0a' }}>{tag}</span>
                  )}
                  <p className="text-sm font-semibold mb-1" style={{ color: tag ? 'rgba(255,255,255,0.6)' : '#888' }}>{size}</p>
                  <p className="text-3xl font-black mb-2" style={{ color: tag ? '#FFB81C' : '#0a0a0a' }}>{price}</p>
                  <p className="text-xs" style={{ color: tag ? 'rgba(255,255,255,0.5)' : '#aaa' }}>{sqft}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-muted-foreground mt-6">Add-ons: Edge Trimming +$10 · Hedge Trimming +$15 · Bagging +$10 · Fertilization +$20</p>
            <div className="text-center mt-8">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm transition-all"
                style={{ background: '#0a0a0a', color: '#FFB81C', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}
              >
                Find Out My Price
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials — dark section */}
        <section className="py-20 px-4 sm:px-6" style={{ background: '#111111' }}>
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-center mb-3" style={{ color: '#FFB81C', letterSpacing: '0.2em' }}>What people are saying</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 leading-tight text-white">Your neighbors already know</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map(({ name, neighborhood, stars, text }) => (
                <div
                  key={name}
                  className="p-6 rounded-2xl border flex flex-col gap-4"
                  style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4" style={{ fill: '#FFB81C', color: '#FFB81C' }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: 'rgba(255,255,255,0.7)' }}>&ldquo;{text}&rdquo;</p>
                  <div>
                    <p className="text-sm font-bold text-white">{name}</p>
                    <p className="text-xs" style={{ color: '#FFB81C' }}>{neighborhood}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner — gold background */}
        <section className="py-20 px-4 sm:px-6" style={{ background: '#FFB81C' }}>
          <div className="max-w-4xl mx-auto text-center" style={{ color: '#0a0a0a' }}>
            <h2 className="text-3xl sm:text-5xl font-black mb-4 leading-tight">Ready for your yard to look right?</h2>
            <p className="mb-10 max-w-md mx-auto text-lg opacity-70">Get your real price in 30 seconds. No account. No calling us. Just book it and we handle the rest.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="px-10 py-4 rounded-full font-black text-base transition-all hover:opacity-90"
                style={{ background: '#0a0a0a', color: '#FFB81C' }}
              >
                Find Out My Price
              </Link>
              <Link
                href="/portfolio"
                className="px-10 py-4 rounded-full font-bold text-base border-2 transition-all hover:bg-black/10"
                style={{ borderColor: 'rgba(0,0,0,0.3)', color: '#0a0a0a' }}
              >
                See Our Work
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
