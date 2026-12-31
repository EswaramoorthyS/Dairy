/**
 * Site-wide content. All farm details are sample content for this demo site:
 * replace them with real ones before publishing.
 */
export const site = {
  name: 'Hundred Bells Dairy',
  tagline: 'Milked at 4. On your doorstep by 7.',
  summary:
    'A 40-acre dairy farm with 120 cows. Every morning’s milk is chilled, tested, packed and delivered before most people wake up.',
  facts: {
    cows: 120,
    acres: 40,
    litresPerDay: 1800,
    milkingTime: '4:00 AM',
    deliveryWindow: '6:00 to 7:00 AM',
  },
  contact: {
    phone: '+91 98765 43210',
    email: 'hello@hundredbells.example',
    address: ['Hundred Bells Dairy Farm', 'Farm Road, Green Valley', 'Your Town 600 000'],
    shopHours: 'Farm shop open every day, 6 AM to 8 PM',
    visitHours: 'Farm visits on Saturdays and Sundays, 7 to 11 AM',
  },
} as const

export type NavItem = {
  to: string
  label: string
}

export const navItems: NavItem[] = [
  { to: '/farm', label: 'The farm' },
  { to: '/farm-to-door', label: 'Farm to door' },
  { to: '/products', label: 'Products' },
  { to: '/smart-farm', label: 'Smart farm' },
]

export const subscribeItem: NavItem = { to: '/subscribe', label: 'Subscribe' }
