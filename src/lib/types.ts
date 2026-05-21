export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          role: 'customer' | 'admin'
          name: string | null
          phone: string | null
          address: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      appointments: {
        Row: {
          id: string
          customer_id: string | null
          scheduled_date: string
          scheduled_time: string
          yard_length: number | null
          yard_width: number | null
          yard_sqft: number | null
          services: string[]
          price: number
          status: 'scheduled' | 'completed' | 'cancelled'
          recurring_frequency: 'none' | 'weekly' | 'biweekly' | 'triweekly'
          notes: string | null
          customer_name: string | null
          customer_email: string | null
          customer_phone: string | null
          customer_address: string | null
          created_at: string
          completed_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['appointments']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['appointments']['Insert']>
      }
      portfolio_jobs: {
        Row: {
          id: string
          image_url: string | null
          before_image_url: string | null
          after_image_url: string | null
          yard_size: 'small' | 'medium' | 'large' | 'xlarge' | null
          yard_sqft: number | null
          location: string | null
          services_done: string[]
          price: number | null
          testimonial: string | null
          customer_name: string | null
          rating: number | null
          date_completed: string | null
          season: 'spring' | 'summer' | 'fall' | 'winter' | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['portfolio_jobs']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['portfolio_jobs']['Insert']>
      }
      availability: {
        Row: {
          id: string
          date: string
          time_slot: string
          is_available: boolean
          booked_by: string | null
          appointment_id: string | null
        }
        Insert: Omit<Database['public']['Tables']['availability']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['availability']['Insert']>
      }
      reminders: {
        Row: {
          id: string
          appointment_id: string | null
          reminder_type: '24h_before' | 'post_service' | 'follow_up'
          sent_at: string | null
          status: 'pending' | 'sent' | 'failed'
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['reminders']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['reminders']['Insert']>
      }
    }
  }
}

export type Appointment = Database['public']['Tables']['appointments']['Row']
export type PortfolioJob = Database['public']['Tables']['portfolio_jobs']['Row']
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Availability = Database['public']['Tables']['availability']['Row']

export interface QuoteState {
  length: string
  width: string
  sqft: string
  addOns: string[]
  frequency: 'none' | 'weekly' | 'biweekly' | 'triweekly'
}
