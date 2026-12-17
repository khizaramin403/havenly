import { PHOTOS } from './properties'

const face = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=720&q=80`

export const agents = [
  { id: 1, name: 'Amara Okafor', role: 'Founding Partner', city: 'Cape Town', photo: face('photo-1494790108377-be9c29b29330'), sales: 142, rating: 4.9, years: 14, langs: ['English', 'Afrikaans'], phone: '+27 21 555 0141', email: 'amara@havenly.studio', bio: 'Amara has spent fourteen years matching families with homes that sit lightly on the land.' },
  { id: 2, name: 'Lucas Ferreira', role: 'Senior Advisor', city: 'Sintra', photo: face('photo-1500648767791-00dcc994a43e'), sales: 98, rating: 4.8, years: 9, langs: ['Portuguese', 'English', 'French'], phone: '+351 21 555 0198', email: 'lucas@havenly.studio', bio: 'A former architect, Lucas reads a house the way most people read a map.' },
  { id: 3, name: 'Mei Tanaka', role: 'Asia Pacific Lead', city: 'Hakone', photo: face('photo-1544005313-94ddf0286df2'), sales: 117, rating: 5.0, years: 11, langs: ['Japanese', 'English'], phone: '+81 460 555 017', email: 'mei@havenly.studio', bio: 'Mei specialises in quiet residences with a strong sense of craft and place.' },
  { id: 4, name: 'Oliver Grant', role: 'Alpine Specialist', city: 'Whistler', photo: face('photo-1507003211169-0a1dd7228f2d'), sales: 86, rating: 4.9, years: 8, langs: ['English'], phone: '+1 604 555 0186', email: 'oliver@havenly.studio', bio: 'Oliver knows every trailhead and every timber cabin within fifty kilometres.' },
  { id: 5, name: 'Sofia Bellini', role: 'Lakes & Coast', city: 'Lake Como', photo: face('photo-1438761681033-6461ffad8d80'), sales: 104, rating: 4.9, years: 12, langs: ['Italian', 'English', 'German'], phone: '+39 031 555 0104', email: 'sofia@havenly.studio', bio: 'Sofia has sold lake houses on Como for over a decade, often to the same families twice.' },
  { id: 6, name: 'Kai Mahina', role: 'Island Advisor', city: 'Ubud', photo: face('photo-1472099645785-5658abf4ff4e'), sales: 73, rating: 4.8, years: 7, langs: ['English', 'Indonesian'], phone: '+62 361 555 073', email: 'kai@havenly.studio', bio: 'Kai helps buyers navigate Bali’s leasehold rules without losing the magic.' },
]

export const testimonials = [
  { quote: 'Havenly found us a cabin we didn’t know we were looking for. The whole process felt calm, which is rare when you’re spending this much.', name: 'Hannah & Theo Lindqvist', meta: 'Bought in Whistler', photo: face('photo-1534528741775-53994a69daeb') },
  { quote: 'They spoke about light, wind and soil before they spoke about square metres. That’s when I knew I was in the right hands.', name: 'Rafael Moreno', meta: 'Bought in Sintra', photo: face('photo-1506794778202-cad84cf45f1d') },
  { quote: 'From the first 3D walkthrough to the keys, everything was clear. We moved from London to Ubud in nine weeks.', name: 'Priya Desai', meta: 'Renting in Ubud', photo: face('photo-1580489944761-15a19d654956') },
]

export const posts = [
  { slug: 'designing-for-slow-living', title: 'Designing for slow living: what we look for in a calm home', excerpt: 'Light that moves through the day, materials that age well, and rooms that invite you to stay a little longer.', cover: PHOTOS.living3, cat: 'Design', date: 'Dec 02, 2026', read: 6 },
  { slug: 'passive-house-guide', title: 'A buyer’s guide to passive and net-zero homes', excerpt: 'How to read an energy certificate, what heat pumps really cost, and the questions to ask before you sign.', cover: PHOTOS.modern2, cat: 'Sustainability', date: 'Nov 18, 2026', read: 8 },
  { slug: 'lake-como-market-2027', title: 'Lake Como in 2027: where the market is heading', excerpt: 'Prices, rental yields and the villages buyers are quietly moving toward this year.', cover: PHOTOS.lake, cat: 'Market', date: 'Nov 04, 2026', read: 5 },
  { slug: 'cabin-in-the-woods', title: 'The case for a cabin in the woods', excerpt: 'Why more families are trading city square metres for a small timber house and a lot more sky.', cover: PHOTOS.cabin1, cat: 'Lifestyle', date: 'Oct 21, 2026', read: 4 },
  { slug: 'bali-leasehold-explained', title: 'Bali leasehold, explained simply', excerpt: 'Freehold, leasehold and PT PMA, what each means for foreign buyers and how long a lease should really be.', cover: PHOTOS.villaPool, cat: 'Guides', date: 'Oct 08, 2026', read: 7 },
  { slug: 'gardens-that-sell', title: 'Gardens that sell: native planting and property value', excerpt: 'Native, low-water gardens are now a selling point. Here is what landscape designers recommend.', cover: PHOTOS.forest, cat: 'Design', date: 'Sep 26, 2026', read: 5 },
]

export const faqs = [
  { q: 'Do you charge buyers a fee?', a: 'No. Buyers never pay Havenly a commission. Our fee is covered by the seller, and we disclose it upfront on every listing.' },
  { q: 'Can I tour a home remotely?', a: 'Yes. Every listing includes a 3D model and most offer live video tours with an advisor who walks the property with you.' },
  { q: 'Do you help international buyers?', a: 'Our advisors work in eleven languages and partner with local lawyers, tax advisors and mortgage brokers in every market we cover.' },
  { q: 'How do you choose which homes to list?', a: 'We list homes that score well on our Eco Index: energy use, materials, water and how well the home sits in its landscape.' },
  { q: 'How quickly can I move in on a rental?', a: 'Most of our rentals are available within 2–4 weeks of signing. Furnished homes can often be ready sooner.' },
]

export const offices = [
  { city: 'Lisbon', addr: 'Rua das Flores 28, 1200-195 Lisboa', phone: '+351 21 555 0100' },
  { city: 'Cape Town', addr: '14 Kloof Nek Rd, Tamboerskloof 8001', phone: '+27 21 555 0100' },
  { city: 'Vancouver', addr: '1055 W Hastings St, BC V6E 2E9', phone: '+1 604 555 0100' },
]
