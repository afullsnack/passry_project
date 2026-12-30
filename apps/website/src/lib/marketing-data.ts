export const featuredEvents = [
  {
    id: 'live-music-festival',
    title: 'Live Music Festival',
    date: 'July 10, 2026',
    venue: 'Eko Atlantic, Lagos',
    price: '₦8,000',
    ticketsLeft: '214 tickets left',
    category: 'Music',
  },
  {
    id: 'afrobeats-night',
    title: 'AfroBeats Night',
    date: 'August 22, 2026',
    venue: 'The Palms, Lagos',
    price: '₦5,000',
    ticketsLeft: '86 tickets left',
    category: 'Nightlife',
  },
  {
    id: 'startup-pitch',
    title: 'Startup Pitch Battle',
    date: 'September 5, 2026',
    venue: 'Civic Centre, Lagos',
    price: '₦3,500',
    ticketsLeft: '41 tickets left',
    category: 'Talks',
  },
] as const

export const featuredProducts = [
  {
    id: 'festival-tee',
    name: 'Festival line tee',
    merchant: 'Harbor Goods',
    market: 'Local',
    price: '₦12,500',
    detail: 'Cotton tee printed for the July lineup.',
  },
  {
    id: 'canvas-tote',
    name: 'Market canvas tote',
    merchant: 'Kite & Loom',
    market: 'Local',
    price: '₦7,800',
    detail: 'A day bag sized for tickets, a bottle, and a light jacket.',
  },
  {
    id: 'wireless-buds',
    name: 'Pocket wireless buds',
    merchant: 'Northline Audio',
    market: 'Global',
    price: '₦28,000',
    detail: 'Ships from the global market with a listed delivery window.',
  },
  {
    id: 'silk-scarf',
    name: 'Evening silk scarf',
    merchant: 'Mei Atelier',
    market: 'China',
    price: '₦16,400',
    detail: 'A China-market listing with merchant notes on fabric and care.',
  },
] as const

export const openMarkets = [
  {
    id: 'headline-start',
    event: 'Live Music Festival',
    question: 'Does the headline act start before 9:00 pm?',
    status: 'Live',
    volume: '₦4.8m',
    bets: '1,246',
    yesPrice: '62¢',
    noPrice: '38¢',
    payout: '₦1.61 per ₦1 on Yes',
  },
  {
    id: 'home-win',
    event: 'Lagos derby night',
    question: 'Does the home side win in regular time?',
    status: 'Live',
    volume: '₦2.1m',
    bets: '804',
    yesPrice: '47¢',
    noPrice: '53¢',
    payout: '₦2.13 per ₦1 on Yes',
  },
  {
    id: 'doors-on-time',
    event: 'AfroBeats Night',
    question: 'Do doors open within 15 minutes of the listed time?',
    status: 'Live',
    volume: '₦960k',
    bets: '312',
    yesPrice: '71¢',
    noPrice: '29¢',
    payout: '₦1.41 per ₦1 on Yes',
  },
] as const

export const testimonials = [
  {
    quote:
      'I bought two tickets on the train, opened the pass at the gate, and the QR scanned on the first try.',
    name: 'Amaka O.',
    role: 'Attendee, Lagos',
  },
  {
    quote:
      'The stall sat next to the event page, so people who came for the show also picked up a tote before doors.',
    name: 'Tunde A.',
    role: 'Merchant, Harbor Goods',
  },
  {
    quote:
      'I checked volume and the Yes price before the match started. The market page kept both numbers in view.',
    name: 'Ifeoma K.',
    role: 'Market participant',
  },
] as const

export const faqs = [
  {
    value: 'platforms',
    question: 'Where can I download Passry?',
    answer:
      'Android is available now. The iOS listing is not yet. Use the store badges on this page for the current download.',
  },
  {
    value: 'tickets',
    question: 'Can I buy a ticket and keep it on my phone?',
    answer:
      'Yes. After checkout the ticket sits in the app as a scannable pass. You can open it at the gate without printing.',
  },
  {
    value: 'store',
    question: 'Do merchants sell beside events?',
    answer:
      'Yes. Featured products show the merchant, the market, and the listed price so you can see who is selling before you open the stall.',
  },
  {
    value: 'markets',
    question: 'What do the live market numbers mean?',
    answer:
      'Volume is the amount already traded. Bets is the count of positions. Estimated payout is the current return if that side settles as listed. Prices move while the event is open.',
  },
  {
    value: 'account',
    question: 'Do I need an account to browse?',
    answer:
      'You can look through featured events, products, and open markets on this page. Buying a ticket, checking out a product, or taking a market position needs an account in the app.',
  },
] as const
