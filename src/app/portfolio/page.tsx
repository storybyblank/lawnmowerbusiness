import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PortfolioGrid from '@/components/portfolio-grid'
import { supabase } from '@/lib/supabase'
import type { PortfolioJob } from '@/lib/types'

export const revalidate = 3600

async function getPortfolioJobs(): Promise<PortfolioJob[]> {
  const { data, error } = await supabase
    .from('portfolio_jobs')
    .select('*')
    .order('date_completed', { ascending: false })

  if (error) {
    console.error('Portfolio fetch error:', error)
    return []
  }
  return (data ?? []) as PortfolioJob[]
}

export default async function PortfolioPage() {
  const jobs = await getPortfolioJobs()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Our work</p>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">Real yards. Real results.</h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Browse completed jobs in your area. Filter by yard size to find one just like yours.
            </p>
          </div>
          <PortfolioGrid jobs={jobs} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
