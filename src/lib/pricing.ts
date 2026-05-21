export const PRICING_TIERS = [
  { label: 'small',  min: 0,     max: 2000,    price: 25 },
  { label: 'medium', min: 2000,  max: 5000,    price: 40 },
  { label: 'large',  min: 5000,  max: 10000,   price: 60 },
  { label: 'xlarge', min: 10000, max: Infinity, price: 85 },
] as const

export const ADD_ONS = {
  edge_trimming:  { label: 'Edge Trimming',  price: 10 },
  hedge_trimming: { label: 'Hedge Trimming', price: 15 },
  bagging:        { label: 'Bagging',        price: 10 },
  fertilization:  { label: 'Fertilization', price: 20 },
} as const

export type AddOnKey = keyof typeof ADD_ONS

export const RECURRING_DISCOUNTS = {
  none:       0,
  weekly:     0.10,
  biweekly:   0.05,
  triweekly:  0,
} as const

export type RecurringFrequency = keyof typeof RECURRING_DISCOUNTS

export const YARD_COMPARISONS: Record<string, string> = {
  small:  'about the size of a basketball court',
  medium: 'about the size of 2–3 basketball courts',
  large:  'about the size of a football field end zone',
  xlarge: 'larger than a full football field',
}

export function getTier(sqft: number) {
  return PRICING_TIERS.find(t => sqft >= t.min && sqft < t.max) ?? PRICING_TIERS[3]
}

export function calculatePrice(
  sqft: number,
  addOns: AddOnKey[],
  frequency: RecurringFrequency = 'none'
) {
  const tier = getTier(sqft)
  const basePrice = tier.price
  const addOnsTotal = addOns.reduce((sum, key) => sum + ADD_ONS[key].price, 0)
  const subtotal = basePrice + addOnsTotal
  const discountRate = RECURRING_DISCOUNTS[frequency]
  const discountAmount = subtotal * discountRate
  const total = subtotal - discountAmount

  return { basePrice, addOnsTotal, discountRate, discountAmount, total, tier: tier.label }
}
