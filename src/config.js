// ─────────────────────────────────────────────
//  Edit everything about the business here.
// ─────────────────────────────────────────────
export const BUSINESS = {
  name: 'Dilisena Home Care',
  short: 'Dilisena',
  // ⚠️ Replace with your REAL number. International format, digits only (used for Call + WhatsApp buttons)
  phone: '94771234567',
  phoneDisplay: '077 123 4567',
  days: 'Weekends & public holidays',
  hours: '7:00 AM – 7:00 PM',
}

export const telLink = `tel:+${BUSINESS.phone}`
export const waLink = (text = `Hi ${BUSINESS.short}! I'd like to book a home cleaning.`) =>
  `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(text)}`

// Hero background photo.
// Best option: put a real photo of your own team / a Sri Lankan home in  public/images/hero.jpg
// and set  HERO_IMAGE = { small: '/images/hero.jpg', large: '/images/hero.jpg' }
const u = (w) => `https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=${w}&q=65`
export const HERO_IMAGE = { small: u(800), large: u(1600) }

export const SERVICES = [
  'Full house cleaning',
  'Deep cleaning',
  'Kitchen cleaning',
  'Bathroom cleaning',
  'Sofa & carpet cleaning',
  'Move-in / move-out cleaning',
]

export const AREAS = [
  'Colombo 1–15', 'Dehiwala', 'Mount Lavinia', 'Nugegoda', 'Rajagiriya', 'Battaramulla',
  'Kotte', 'Maharagama', 'Boralesgamuwa', 'Wattala', 'Kelaniya', 'Moratuwa',
]
