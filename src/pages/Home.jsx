import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Compass, KeyRound, Leaf, MapPin, Quote, Search, Sparkles, Sprout, Sun, Trees } from 'lucide-react'
import { HeroScene, CityScene, TerrainScene, OrbScene } from '../components/three/Scenes'
import { Button, Select, Tabs } from '../components/ui/Controls'
import { CountUp, ImageReveal, Magnetic, Reveal, ScrollText, SplitText, VelocityMarquee } from '../components/ui/Motion'
import PropertyCard from '../components/PropertyCard'
import { CITIES, img, PHOTOS, properties, TYPES } from '../data/properties'
import { agents, posts, testimonials } from '../data/content'

const ease = [0.22, 1, 0.36, 1]

export default function Home() {
  return (
    <>
      <Hero />
      <Strip />
      <Intro />
      <Featured />
      <Collections />
      <Explore />
      <WhyUs />
      <Process />
      <Testimonials />
      <AgentsPreview />
      <JournalPreview />
      <CTA />
    </>
  )
}

/* ───────────── HERO ───────────── */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const textY = useTransform(scrollYProgress, [0, 0.5], ['0%', '-30%'])
  const textO = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const secondO = useTransform(scrollYProgress, [0.5, 0.7, 0.95], [0, 1, 1])
  const secondY = useTransform(scrollYProgress, [0.5, 0.75], [60, 0])
  const searchO = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  return (
    <section ref={ref} className="relative h-[220vh] bg-forest-950">
      <div className="grain sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_45%,#2b5d42_0%,#0d2419_45%,#08180f_80%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_60%_100%,rgba(216,196,160,.22),transparent_60%)]" />
        <div className="absolute inset-0">
          <HeroScene progress={scrollYProgress} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest-950/80 via-forest-950/20 to-transparent max-md:bg-gradient-to-b max-md:from-forest-950/70 max-md:via-transparent max-md:to-forest-950/80" />

        {/* headline */}
        <motion.div style={{ y: textY, opacity: textO }} className="container-x pointer-events-none relative z-[2] flex h-full flex-col justify-center pb-40 pt-24 text-sand-50 max-md:justify-start max-md:pt-32">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="eyebrow text-sand-300">
            Homes in harmony with nature
          </motion.p>
          <h1 className="h-display mt-6 max-w-3xl text-[13vw] sm:text-7xl lg:text-[7.2rem]">
            <HeroWords text="Find a home that breathes with you." italic={[3, 4]} />
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} className="mt-6 max-w-md text-base leading-relaxed text-sand-100/70 max-sm:hidden sm:text-lg">
            Villas, cabins and lake houses designed with the land. Each one is scored for light, materials and energy before we list it.
          </motion.p>
        </motion.div>

        {/* second beat on scroll */}
        <motion.div style={{ opacity: secondO, y: secondY }} className="container-x pointer-events-none absolute inset-x-0 bottom-[12vh] z-[2] text-sand-50">
          <p className="eyebrow text-sand-300">The Moss Pavilion · Sintra</p>
          <p className="h-display mt-4 max-w-xl text-4xl sm:text-6xl">
            Designed <span className="italic text-sand-300">with</span> the land, not against it.
          </p>
          <div className="pointer-events-auto mt-6">
            <Button to="/properties/the-moss-pavilion" variant="sand" icon={<ArrowUpRight size={16} />}>
              Explore this home
            </Button>
          </div>
        </motion.div>

        <motion.div style={{ opacity: searchO }} className="absolute inset-x-0 bottom-6 z-[3] sm:bottom-10">
          <HeroSearch />
        </motion.div>

        <motion.div style={{ opacity: searchO }} className="absolute bottom-10 right-8 z-[3] hidden flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-sand-200/60 xl:flex">
          <span className="[writing-mode:vertical-rl]">Scroll</span>
          <span className="relative h-14 w-px overflow-hidden bg-sand-200/20">
            <motion.span animate={{ y: ['-100%', '100%'] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }} className="absolute inset-0 bg-sand-200" />
          </span>
        </motion.div>
      </div>
    </section>
  )
}

function HeroWords({ text, italic }) {
  return text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top">
      <motion.span
        className={`inline-block ${italic.includes(i) ? 'italic text-sand-300' : ''}`}
        initial={{ y: '115%', rotate: 5 }}
        animate={{ y: '0%', rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease }}
      >
        {w}&nbsp;
      </motion.span>
    </span>
  ))
}

function HeroSearch() {
  const nav = useNavigate()
  const [status, setStatus] = useState('sale')
  const [city, setCity] = useState('')
  const [type, setType] = useState('')
  const [beds, setBeds] = useState('')
  const go = () => {
    const q = new URLSearchParams()
    q.set('status', status)
    if (city) q.set('city', city)
    if (type) q.set('type', type)
    if (beds) q.set('beds', beds)
    nav(`/properties?${q}`)
  }
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease }} className="container-x">
      <div className="glass max-w-4xl rounded-[28px] p-3 text-sand-50 shadow-2xl shadow-black/20 sm:p-4">
        <div className="mb-3 flex items-center justify-between px-1">
          <Tabs dark tabs={[{ value: 'sale', label: 'Buy' }, { value: 'rent', label: 'Rent' }]} value={status} onChange={setStatus} />
          <span className="hidden text-xs text-sand-200/60 sm:block">{properties.length} curated homes · 8 regions</span>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-[1.3fr_1fr_1fr_auto]">
          <Select up dark className="col-span-2 md:col-span-1" icon={<MapPin size={15} className="opacity-60" />} placeholder="Where to?" value={city} onChange={setCity} options={[{ value: '', label: 'Anywhere' }, ...CITIES.map((c) => ({ value: c.split(',')[0], label: c }))]} />
          <Select up dark placeholder="Home type" value={type} onChange={setType} options={[{ value: '', label: 'Any type' }, ...TYPES]} />
          <Select up dark placeholder="Bedrooms" value={beds} onChange={setBeds} options={[{ value: '', label: 'Any' }, ...['1', '2', '3', '4', '5'].map((b) => ({ value: b, label: `${b}+ beds` }))]} />
          <button onClick={go} className="col-span-2 flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-sand-200 px-7 font-medium text-forest-950 transition hover:bg-sand-300 md:col-span-1">
            <Search size={17} /> Search
          </button>
        </div>
      </div>
    </motion.div>
  )
}

/* ───────────── MARQUEE ───────────── */
function Strip() {
  const words = ['Villas', 'Forest Cabins', 'Lake Houses', 'Penthouses', 'Coastal Retreats', 'Townhouses']
  return (
    <section className="border-y border-forest-900/10 bg-sand-100 py-7">
      <VelocityMarquee baseVelocity={-1.4}>
        {words.map((w) => (
          <span key={w} className="flex items-center gap-10 pr-10 font-display text-4xl italic text-forest-800 sm:text-6xl">
            {w} <Leaf className="text-clay" size={30} />
          </span>
        ))}
      </VelocityMarquee>
    </section>
  )
}

/* ───────────── INTRO + STATS ───────────── */
function Intro() {
  const stats = [
    { n: 1240, s: '+', l: 'Homes placed since 2014' },
    { n: 98, s: '%', l: 'Clients who would refer us' },
    { n: 8, s: '', l: 'Regions, three continents' },
    { n: 4.9, s: '', l: 'Average advisor rating', d: 1 },
  ]
  return (
    <section className="bg-sand-50 py-28 sm:py-40">
      <div className="container-x">
        <p className="eyebrow text-forest-600">Our philosophy</p>
        <ScrollText
          className="h-display mt-8 max-w-5xl text-4xl leading-[1.08] sm:text-6xl"
          text="We believe a home should feel like a clearing in the forest. Calm light, honest materials and room to breathe. So we look past square metres to how a place feels at 7am and at dusk."
        />
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-forest-900/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="bg-sand-50 p-7 sm:p-10">
              <p className="font-display text-5xl text-forest-800 sm:text-6xl">
                <CountUp to={s.n} suffix={s.s} decimals={s.d || 0} />
              </p>
              <p className="mt-3 text-sm text-forest-900/60">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHead({ eyebrow, title, italic, cta, to, dark }) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className={`eyebrow ${dark ? 'text-sand-300' : 'text-forest-600'}`}>{eyebrow}</p>
        <h2 className="h-display mt-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
          <SplitText text={title} italic={italic} />
        </h2>
      </div>
      {cta && (
        <Reveal>
          <Button to={to} variant={dark ? 'outline-light' : 'outline'} icon={<ArrowRight size={16} />}>
            {cta}
          </Button>
        </Reveal>
      )}
    </div>
  )
}

/* ───────────── FEATURED ───────────── */
function Featured() {
  const [tab, setTab] = useState('all')
  const list = properties.filter((p) => p.featured && (tab === 'all' || p.status === tab)).slice(0, 6)
  return (
    <section className="bg-sand-50 pb-28 sm:pb-40">
      <div className="container-x">
        <SectionHead eyebrow="Featured listings" title="Homes worth slowing down for" italic={[3, 4]} cta="All properties" to="/properties" />
        <div className="mt-10">
          <Tabs tabs={[{ value: 'all', label: 'All' }, { value: 'sale', label: 'For sale' }, { value: 'rent', label: 'For rent' }]} value={tab} onChange={setTab} />
        </div>
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, ease }}>
                <PropertyCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

/* ───────────── HORIZONTAL COLLECTIONS ───────────── */
function Collections() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  useLayoutEffect(() => {
    const m = () => track.current && setDist(track.current.scrollWidth - window.innerWidth)
    m()
    const ro = new ResizeObserver(m)
    ro.observe(track.current)
    window.addEventListener('resize', m)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', m)
    }
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const items = [
    { t: 'Forest Cabins', d: 'Timber, fire and silence', img: PHOTOS.cabin1, type: 'Cabin', icon: Trees },
    { t: 'Coastal Villas', d: 'Salt air and long horizons', img: PHOTOS.villaPool, type: 'Villa', icon: Sun },
    { t: 'Lake Houses', d: 'Mornings on still water', img: PHOTOS.lake, type: 'Lake House', icon: Compass },
    { t: 'Sky Penthouses', d: 'Above the canopy', img: PHOTOS.apt1, type: 'Penthouse', icon: Sparkles },
    { t: 'Garden Townhouses', d: 'Courtyards and lemon trees', img: PHOTOS.house2, type: 'Townhouse', icon: Sprout },
  ]
  return (
    <section ref={ref} className="relative bg-forest-950 text-sand-50" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="grain sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="container-x relative z-[2] mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-sand-300">Collections</p>
            <h2 className="h-display mt-4 text-5xl sm:text-7xl">
              Choose your <span className="italic text-sand-300">landscape</span>
            </h2>
          </div>
          <div className="hidden w-48 md:block">
            <div className="h-px w-full bg-sand-100/15">
              <motion.div style={{ width: bar }} className="h-px bg-clay" />
            </div>
          </div>
        </div>
        <motion.div ref={track} style={{ x }} className="relative z-[2] flex w-max gap-5 px-5 sm:gap-8 sm:px-8 lg:px-[max(2rem,calc((100vw-1320px)/2+2rem))]">
          {items.map((c, i) => (
            <Link
              key={c.t}
              to={`/properties?type=${encodeURIComponent(c.type)}`}
              className="group relative h-[58vh] w-[78vw] shrink-0 overflow-hidden rounded-[32px] sm:w-[48vw] lg:w-[30vw]"
            >
              <img src={img(c.img, 1000)} alt={c.t} loading="lazy" className="h-full w-full object-cover transition duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/10 to-transparent" />
              <span className="absolute left-6 top-6 font-display text-sm text-sand-200/70">0{i + 1}</span>
              <span className="glass absolute right-5 top-5 grid size-12 place-items-center rounded-full transition duration-500 group-hover:rotate-45 group-hover:bg-sand-100 group-hover:text-forest-950">
                <ArrowUpRight size={20} />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <c.icon size={22} className="mb-4 text-sand-300" />
                <h3 className="font-display text-4xl">{c.t}</h3>
                <p className="mt-2 text-sand-100/70">{c.d}</p>
                <p className="mt-4 text-sm text-sand-300">{properties.filter((p) => p.type === c.type).length} homes</p>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ───────────── 3D CITY EXPLORER ───────────── */
const PINS = [
  { label: 'Sintra', pos: [-4, 0, -3] },
  { label: 'Whistler', pos: [3.5, 0, -5] },
  { label: 'Lake Como', pos: [5, 0, 2] },
  { label: 'Ubud', pos: [-2, 0, 4.5] },
  { label: 'Queenstown', pos: [0.5, 0, -0.5] },
  { label: 'Big Sur', pos: [-6.5, 0, 1.5] },
]
function Explore() {
  const [active, setActive] = useState(0)
  const city = PINS[active].label
  const list = properties.filter((p) => p.city === city)
  return (
    <section className="relative overflow-hidden bg-sand-100 py-28 sm:py-36">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-forest-600">Explore by region</p>
          <h2 className="h-display mt-5 text-5xl sm:text-6xl">
            <SplitText text="Eight regions, one way of living" italic={[3, 4]} />
          </h2>
          <p className="mt-6 max-w-md text-forest-900/65">Tap a pin on the map, or pick a region below. The 3D map shows where each of our homes sits.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {PINS.map((p, i) => (
              <button
                key={p.label}
                onClick={() => setActive(i)}
                className={`rounded-full border px-4 py-2 text-sm transition ${i === active ? 'border-forest-800 bg-forest-800 text-sand-50' : 'border-forest-900/15 hover:border-forest-900/40'}`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={city} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="mt-8 space-y-3">
              {list.map((p) => (
                <Link key={p.id} to={`/properties/${p.id}`} className="group flex items-center gap-4 rounded-2xl bg-white/70 p-3 transition hover:bg-white">
                  <img src={img(p.images[0], 200)} alt="" className="size-16 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{p.title}</p>
                    <p className="text-sm text-forest-900/55">
                      {p.type} · {p.beds} beds
                    </p>
                  </div>
                  <ArrowUpRight size={18} className="mr-2 transition group-hover:rotate-45" />
                </Link>
              ))}
              <Link to={`/properties?city=${encodeURIComponent(city)}`} className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-forest-700 hover:underline">
                View all in {city} <ArrowRight size={14} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="relative h-[440px] [mask-image:radial-gradient(closest-side,black_75%,transparent)] sm:h-[560px] lg:col-span-7 lg:h-[680px]">
          <CityScene pins={PINS} active={active} onSelect={setActive} />
        </div>
      </div>
    </section>
  )
}

/* ───────────── WHY US over 3D terrain ───────────── */
function WhyUs() {
  const items = [
    { icon: Leaf, t: 'Eco Index on every home', d: 'Each listing is scored for energy, water, materials and landscape fit, from 0 to 100.' },
    { icon: Compass, t: '3D walkthroughs', d: 'Explore a home in 3D before you book a flight. Walk the rooms and check the sun path.' },
    { icon: KeyRound, t: 'One advisor, start to keys', d: 'A single advisor handles your search, negotiation, legal checks and handover.' },
  ]
  return (
    <section className="grain relative overflow-hidden bg-forest-950 py-32 text-sand-50 sm:py-44">
      <TerrainScene />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-950 via-transparent to-forest-950" />
      <div className="container-x relative z-[2]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center text-sand-300">Why Havenly</p>
          <h2 className="h-display mt-5 text-5xl sm:text-7xl">
            <SplitText text="Real estate, rooted in the landscape" italic={[4, 5]} />
          </h2>
        </div>
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.12}>
              <SpotlightCard>
                <span className="grid size-14 place-items-center rounded-2xl bg-sand-200/10 text-sand-300">
                  <it.icon size={24} />
                </span>
                <h3 className="mt-10 font-display text-3xl">{it.t}</h3>
                <p className="mt-3 leading-relaxed text-sand-100/65">{it.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** React Bits "SpotlightCard" style: radial light follows the cursor */
function SpotlightCard({ children }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 50, y: 50, o: 0 })
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect()
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, o: 1 })
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, o: 0 }))}
      className="relative h-full overflow-hidden rounded-[28px] border border-sand-100/10 bg-forest-900/50 p-8 backdrop-blur-md sm:p-10"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{ opacity: pos.o, background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(216,196,160,.14), transparent 60%)` }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

/* ───────────── PROCESS: sticky stacking cards ───────────── */
function Process() {
  const steps = [
    { n: '01', t: 'Tell us how you want to live', d: 'A 30-minute call about light, rhythm, family and landscape. Then budget and bedrooms.', img: PHOTOS.living1 },
    { n: '02', t: 'Walk homes in 3D, then in person', d: 'We shortlist 5–8 homes, share 3D tours, and organise visits that fit into a single trip.', img: PHOTOS.interior3 },
    { n: '03', t: 'Negotiate and check everything', d: 'Surveys, energy audits, legal checks and fair pricing, handled by your advisor and partners.', img: PHOTOS.kitchen },
    { n: '04', t: 'Move in and settle', d: 'Keys, utilities, local introductions and a welcome basket from the nearest farm.', img: PHOTOS.bedroom },
  ]
  return (
    <section className="bg-sand-50 py-28 sm:py-40">
      <div className="container-x">
        <SectionHead eyebrow="How it works" title="From first call to first morning" italic={[4, 5]} />
        <div className="mt-16">
          {steps.map((s, i) => (
            <div key={s.n} className="sticky pb-6" style={{ top: `calc(110px + ${i * 28}px)` }}>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.9, ease }}
                className={`grid overflow-hidden rounded-[32px] shadow-xl shadow-forest-950/5 md:grid-cols-2 ${i % 2 ? 'bg-forest-800 text-sand-50' : 'bg-sand-200'}`}
              >
                <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
                  <span className={`font-display text-7xl ${i % 2 ? 'text-sand-300/40' : 'text-forest-800/25'}`}>{s.n}</span>
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl">{s.t}</h3>
                    <p className={`mt-4 max-w-md leading-relaxed ${i % 2 ? 'text-sand-100/70' : 'text-forest-900/70'}`}>{s.d}</p>
                  </div>
                </div>
                <div className="h-60 md:h-auto md:min-h-[380px]">
                  <img src={img(s.img, 900)} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── TESTIMONIALS ───────────── */
function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  return (
    <section className="overflow-hidden bg-sand-100 py-28 sm:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={t.photo}
              src={t.photo}
              alt={t.name}
              initial={{ opacity: 0, rotate: -6, scale: 0.9, x: -40 }}
              animate={{ opacity: 1, rotate: -3, scale: 1, x: 0 }}
              exit={{ opacity: 0, rotate: 6, scale: 0.9, x: 40 }}
              transition={{ duration: 0.8, ease }}
              className="absolute inset-0 h-full w-full rounded-[32px] object-cover shadow-2xl"
            />
          </AnimatePresence>
          <div className="absolute -bottom-6 -right-4 z-10 grid size-24 animate-spin-slow place-items-center rounded-full bg-clay text-white sm:-right-8">
            <svg viewBox="0 0 100 100" className="absolute inset-0">
              <path id="c" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" fill="none" />
              <text fontSize="10.5" letterSpacing="2.5" fill="currentColor">
                <textPath href="#c">HAPPY HOMEOWNERS • HAVENLY •</textPath>
              </text>
            </svg>
            <Quote size={22} />
          </div>
        </div>
        <div>
          <p className="eyebrow text-forest-600">Kind words</p>
          <AnimatePresence mode="wait">
            <motion.blockquote key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6, ease }}>
              <p className="h-display mt-6 text-3xl leading-tight sm:text-5xl">“{t.quote}”</p>
              <footer className="mt-8">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-forest-900/55">{t.meta}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="mt-10 flex items-center gap-3">
            {testimonials.map((_, j) => (
              <button key={j} onClick={() => setI(j)} aria-label={`Testimonial ${j + 1}`} className="h-2 rounded-full bg-forest-900/15 transition-all duration-500" style={{ width: j === i ? 48 : 8, background: j === i ? 'var(--color-forest-700)' : undefined }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────── AGENTS ───────────── */
function AgentsPreview() {
  return (
    <section className="bg-sand-50 py-28 sm:py-36">
      <div className="container-x">
        <SectionHead eyebrow="Advisors" title="People who know the land" italic={[4]} cta="Meet the team" to="/agents" />
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {agents.slice(0, 4).map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08} className="w-[72vw] shrink-0 snap-start sm:w-auto">
              <Link to="/agents" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
                  <img src={a.photo} alt={a.name} loading="lazy" className="h-full w-full object-cover grayscale-[40%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  <span className="absolute left-4 top-4 rounded-full bg-sand-50/85 px-3 py-1 text-xs font-medium backdrop-blur">{a.city}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl">{a.name}</h3>
                <p className="text-sm text-forest-900/55">{a.role}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── JOURNAL ───────────── */
function JournalPreview() {
  const [first, ...rest] = posts
  return (
    <section className="bg-sand-50 pb-28 sm:pb-36">
      <div className="container-x">
        <SectionHead eyebrow="Journal" title="Notes on calm living" italic={[3]} cta="Read the journal" to="/journal" />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Link to={`/journal/${first.slug}`} className="group block">
            <ImageReveal src={img(first.cover, 1100)} alt="" className="aspect-[4/3] rounded-[28px]" />
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-forest-600">
              {first.cat} · {first.read} min read
            </p>
            <h3 className="mt-2 font-display text-3xl transition group-hover:text-forest-600">{first.title}</h3>
          </Link>
          <div className="divide-y divide-forest-900/10">
            {rest.slice(0, 3).map((p) => (
              <Link key={p.slug} to={`/journal/${p.slug}`} className="group flex gap-5 py-6 first:pt-0">
                <img src={img(p.cover, 400)} alt="" loading="lazy" className="aspect-square w-28 shrink-0 rounded-2xl object-cover sm:w-36" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-forest-600">{p.cat}</p>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-forest-900/50">{p.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────── CTA with 3D orb ───────────── */
function CTA() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain relative overflow-hidden rounded-[40px] bg-forest-900 py-28 text-sand-50 sm:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(192,138,91,.25),transparent_55%)]" />
        <OrbScene />
        <div className="container-x pointer-events-none relative z-[2] text-center">
          <p className="eyebrow justify-center text-sand-300">Start here</p>
          <h2 className="h-display mx-auto mt-6 max-w-4xl text-5xl sm:text-8xl">
            <SplitText text="Your quieter life is one call away" italic={[2]} />
          </h2>
          <div className="pointer-events-auto mt-12 flex flex-wrap justify-center gap-3">
            <Magnetic>
              <Button to="/contact" variant="sand" size="lg" icon={<ArrowUpRight size={18} />}>
                Book a free consultation
              </Button>
            </Magnetic>
            <Magnetic>
              <Button to="/properties" variant="outline-light" size="lg">
                Browse homes
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
