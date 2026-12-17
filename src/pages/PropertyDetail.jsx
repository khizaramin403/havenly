import { lazy, Suspense, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Bath, BedDouble, Box, Calendar, Car, Check, ChevronLeft, ChevronRight, Expand, Images, Leaf, MapPin, Phone, Ruler, Share2, Star, Trees } from 'lucide-react'
import { formatPrice, getProperty, img, properties } from '../data/properties'
import { agents } from '../data/content'
import { Button, Field, Select, Slider, Tabs } from '../components/ui/Controls'
import { Modal } from '../components/ui/Overlays'
import { Reveal } from '../components/ui/Motion'
import PropertyCard, { FavButton } from '../components/PropertyCard'
import { useApp } from '../context/AppContext'
import NotFound from './NotFound'

const ModelViewer = lazy(() => import('../components/three/Scenes').then((m) => ({ default: m.ModelViewer })))
const ease = [0.22, 1, 0.36, 1]

export default function PropertyDetail() {
  const { id } = useParams()
  const p = getProperty(id)
  const [lightbox, setLightbox] = useState(-1)
  const [mode, setMode] = useState('photos')
  const { toast } = useApp()
  if (!p) return <NotFound />
  const agent = agents.find((a) => a.id === p.agentId)
  const similar = properties.filter((x) => x.id !== p.id && (x.type === p.type || x.city === p.city)).slice(0, 3)

  return (
    <>
      <section className="bg-forest-950 pb-10 pt-28 text-sand-50 sm:pt-32">
        <div className="container-x">
          <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-sand-200/70 transition hover:text-sand-50">
            <ArrowLeft size={16} /> All properties
          </Link>
          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-sand-200 px-3 py-1 text-xs font-medium text-forest-950">{p.status === 'rent' ? 'For rent' : 'For sale'}</span>
                <span className="rounded-full border border-sand-100/20 px-3 py-1 text-xs">{p.type}</span>
                <span className="flex items-center gap-1 rounded-full border border-sand-100/20 px-3 py-1 text-xs">
                  <Leaf size={12} className="text-sage" /> Eco Index {p.eco}
                </span>
              </div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="h-display mt-5 text-5xl sm:text-7xl">
                {p.title}
              </motion.h1>
              <p className="mt-3 flex items-center gap-2 text-sand-100/70">
                <MapPin size={16} /> {p.location}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Tabs dark tabs={[{ value: 'photos', label: 'Photos' }, { value: '3d', label: '3D model' }]} value={mode} onChange={setMode} />
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href)
                  toast('Link copied to clipboard', 'success')
                }}
                aria-label="Share"
                className="grid size-11 place-items-center rounded-full border border-sand-100/20 transition hover:bg-white/10"
              >
                <Share2 size={17} />
              </button>
              <FavButton id={p.id} className="!size-11" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'photos' ? (
              <motion.div key="photos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-10 grid h-[60vh] min-h-[420px] grid-cols-4 grid-rows-2 gap-3">
                {p.images.map((src, i) => (
                  <motion.button
                    key={src}
                    onClick={() => setLightbox(i)}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: i * 0.08, ease }}
                    className={`group relative overflow-hidden rounded-[24px] ${i === 0 ? 'col-span-4 row-span-2 md:col-span-2' : i === 1 ? 'hidden md:col-span-2 md:block' : 'hidden md:block'}`}
                  >
                    <img src={img(src, i === 0 ? 1400 : 800)} alt={`${p.title} photo ${i + 1}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    {i === 0 && (
                      <span className="glass absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-4 py-2 text-sm">
                        <Images size={16} /> View {p.images.length} photos
                      </span>
                    )}
                    <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-black/30 opacity-0 backdrop-blur transition group-hover:opacity-100">
                      <Expand size={16} />
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            ) : (
              <motion.div key="3d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative mt-10 h-[60vh] min-h-[420px] overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_40%,#2b5d42,#08180f)]">
                <Suspense fallback={<div className="grid h-full place-items-center text-sand-200/60">Loading 3D model…</div>}>
                  <ModelViewer />
                </Suspense>
                <span className="glass pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-4 py-2 text-sm">
                  <Box size={16} /> Drag to orbit · scroll to zoom
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-sand-50 py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_400px]">
          <div className="space-y-16">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                [BedDouble, p.beds, 'Bedrooms'],
                [Bath, p.baths, 'Bathrooms'],
                [Ruler, p.area.toLocaleString(), 'Sq ft'],
                [Trees, p.lot.toLocaleString(), 'Lot sq ft'],
                [Car, p.garage, 'Garage'],
                [Calendar, p.year, 'Built'],
              ].map(([I, v, l]) => (
                <div key={l} className="rounded-2xl bg-white p-4 ring-1 ring-forest-900/5">
                  <I size={18} className="text-forest-600" />
                  <p className="mt-3 font-display text-2xl">{v}</p>
                  <p className="text-xs text-forest-900/55">{l}</p>
                </div>
              ))}
            </div>

            <Reveal>
              <h2 className="font-display text-4xl">About this home</h2>
              <p className="mt-5 text-lg leading-relaxed text-forest-900/75">{p.description}</p>
              <p className="mt-4 leading-relaxed text-forest-900/65">
                Inside, the plan opens toward the landscape, with deep overhangs that shade summer sun and let the low winter light reach the back of the rooms. Natural materials are used throughout: lime plaster,
                oiled oak and local stone. Systems are quiet and efficient, with a heat pump, mechanical ventilation with heat recovery, and rooftop solar sized to cover the home’s annual use.
              </p>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-4xl">Amenities</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {p.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 ring-1 ring-forest-900/5">
                    <span className="grid size-7 place-items-center rounded-full bg-forest-700 text-sand-50">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>

            <EcoBreakdown score={p.eco} />
            {p.status === 'sale' && <Mortgage price={p.price} />}

            <Reveal>
              <h2 className="font-display text-4xl">Location</h2>
              <div className="relative mt-6 h-80 overflow-hidden rounded-[28px] bg-forest-800">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#3f7a58,#143322)]">
                  <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden>
                    <defs>
                      <pattern id="topo" width="80" height="80" patternUnits="userSpaceOnUse">
                        <path d="M0 40 Q20 20 40 40 T80 40" fill="none" stroke="#d8c4a0" strokeWidth="1" />
                        <path d="M0 60 Q20 40 40 60 T80 60" fill="none" stroke="#d8c4a0" strokeWidth="1" />
                        <path d="M0 20 Q20 0 40 20 T80 20" fill="none" stroke="#d8c4a0" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#topo)" />
                  </svg>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="relative mx-auto grid size-16 place-items-center">
                      <span className="absolute inset-0 animate-ping rounded-full bg-clay/40" />
                      <span className="grid size-12 place-items-center rounded-full bg-clay text-white shadow-xl">
                        <MapPin size={22} />
                      </span>
                    </span>
                    <p className="mt-3 rounded-full bg-forest-950/80 px-4 py-2 text-sm text-sand-50 backdrop-blur">{p.location}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[28px] bg-white p-7 shadow-xl shadow-forest-950/5 ring-1 ring-forest-900/5">
              <p className="text-sm text-forest-900/55">{p.status === 'rent' ? 'Monthly rent' : 'Asking price'}</p>
              <p className="font-display text-5xl text-forest-800">{formatPrice(p.price, p.status)}</p>
              {p.status === 'sale' && <p className="mt-1 text-sm text-forest-900/50">${Math.round(p.price / p.area).toLocaleString()} per sq ft</p>}
              <div className="my-6 h-px bg-forest-900/10" />
              <div className="flex items-center gap-4">
                <img src={agent.photo} alt={agent.name} className="size-14 rounded-2xl object-cover" />
                <div className="flex-1">
                  <p className="font-medium">{agent.name}</p>
                  <p className="flex items-center gap-1 text-sm text-forest-900/55">
                    <Star size={13} className="fill-clay text-clay" /> {agent.rating} · {agent.role}
                  </p>
                </div>
                <a href={`tel:${agent.phone}`} aria-label="Call agent" className="grid size-11 place-items-center rounded-full bg-forest-900/5 transition hover:bg-forest-900/10">
                  <Phone size={17} />
                </a>
              </div>
              <TourForm title={p.title} />
            </div>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="bg-sand-100 py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-display text-5xl">
              You may also <span className="italic text-forest-600">love</span>
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s, i) => (
                <PropertyCard key={s.id} p={s} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox images={p.images} index={lightbox} setIndex={setLightbox} title={p.title} />
    </>
  )
}

function TourForm({ title }) {
  const { toast, user } = useApp()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', date: '', time: '', kind: 'in-person' })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(false)
  const today = new Date().toISOString().split('T')[0]
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Your name, please'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'A valid email, please'
    if (!form.date) er.date = 'Pick a date'
    if (!form.time) er.time = 'Pick a time'
    setErr(er)
    if (Object.keys(er).length) return
    setDone(true)
    toast('Tour requested. We’ll confirm within 2 hours.', 'success')
  }
  if (done)
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-6 rounded-2xl bg-forest-800 p-6 text-center text-sand-50">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-sand-200 text-forest-900">
          <Check />
        </span>
        <p className="mt-4 font-display text-2xl">Tour requested</p>
        <p className="mt-2 text-sm text-sand-100/70">
          {form.kind === 'video' ? 'Video tour' : 'Visit'} of {title} on {new Date(form.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })} at {form.time}.
        </p>
        <button onClick={() => setDone(false)} className="mt-4 text-sm underline underline-offset-4">
          Change details
        </button>
      </motion.div>
    )
  const set = (k) => (e) => setForm({ ...form, [k]: e?.target ? e.target.value : e })
  return (
    <form onSubmit={submit} noValidate className="mt-6 space-y-3">
      <p className="font-display text-2xl">Schedule a tour</p>
      <Tabs tabs={[{ value: 'in-person', label: 'In person' }, { value: 'video', label: 'Video call' }]} value={form.kind} onChange={set('kind')} className="w-full [&>button]:flex-1" />
      <Field placeholder="Full name" value={form.name} onChange={set('name')} error={err.name} aria-label="Full name" />
      <Field placeholder="Email" type="email" value={form.email} onChange={set('email')} error={err.email} aria-label="Email" />
      <div className="grid grid-cols-2 gap-3">
        <Field type="date" min={today} value={form.date} onChange={set('date')} error={err.date} aria-label="Date" />
        <div>
          <Select up placeholder="Time" value={form.time} onChange={set('time')} options={['09:00', '10:30', '12:00', '14:00', '15:30', '17:00']} />
          {err.time && <p className="mt-1.5 text-xs text-red-500">{err.time}</p>}
        </div>
      </div>
      <Button type="submit" className="w-full">
        Request tour
      </Button>
      <p className="text-center text-xs text-forest-900/45">Free, with no obligation. Cancel anytime.</p>
    </form>
  )
}

function Mortgage({ price }) {
  const [down, setDown] = useState(20)
  const [rate, setRate] = useState(4.5)
  const [years, setYears] = useState(30)
  const loan = price * (1 - down / 100)
  const r = rate / 100 / 12
  const n = years * 12
  const monthly = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n))
  const tax = (price * 0.009) / 12
  const ins = (price * 0.0035) / 12
  const total = monthly + tax + ins
  const parts = [
    ['Principal & interest', monthly, '#1d4630'],
    ['Property tax', tax, '#c08a5b'],
    ['Insurance', ins, '#a9bb9b'],
  ]
  const C = 2 * Math.PI * 70
  let acc = 0
  return (
    <Reveal>
      <h2 className="font-display text-4xl">Mortgage calculator</h2>
      <div className="mt-6 grid items-center gap-10 rounded-[28px] bg-white p-7 ring-1 ring-forest-900/5 sm:p-10 md:grid-cols-[1fr_220px]">
        <div className="space-y-7">
          <Slider label="Down payment" min={5} max={60} value={down} onChange={setDown} format={(v) => `${v}% · $${Math.round((price * v) / 100).toLocaleString()}`} />
          <Slider label="Interest rate" min={1} max={9} step={0.1} value={rate} onChange={setRate} format={(v) => `${v.toFixed(1)}%`} />
          <Slider label="Loan term" min={10} max={35} step={5} value={years} onChange={setYears} format={(v) => `${v} years`} />
          <ul className="space-y-2 pt-2 text-sm">
            {parts.map(([l, v, c]) => (
              <li key={l} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-forest-900/65">
                  <span className="size-2.5 rounded-full" style={{ background: c }} /> {l}
                </span>
                <span className="font-medium">${Math.round(v).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto size-[220px]">
          <svg viewBox="0 0 160 160" className="-rotate-90">
            <circle cx="80" cy="80" r="70" fill="none" stroke="#f3ebdd" strokeWidth="14" />
            {parts.map(([l, v, c]) => {
              const len = (v / total) * C
              const el = <motion.circle key={l} cx="80" cy="80" r="70" fill="none" stroke={c} strokeWidth="14" strokeDasharray={`${len} ${C}`} animate={{ strokeDashoffset: -acc }} initial={false} transition={{ duration: 0.6 }} />
              acc += len
              return el
            })}
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className="font-display text-3xl">${Math.round(total).toLocaleString()}</p>
              <p className="text-xs text-forest-900/55">per month</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

function EcoBreakdown({ score }) {
  const rows = useMemo(
    () => [
      ['Energy', Math.min(99, score + 6)],
      ['Water', Math.max(40, score - 8)],
      ['Materials', Math.min(99, score + 2)],
      ['Landscape fit', Math.max(45, score - 3)],
    ],
    [score],
  )
  return (
    <Reveal>
      <div className="flex items-end justify-between">
        <h2 className="font-display text-4xl">Eco Index</h2>
        <p className="font-display text-5xl text-forest-600">
          {score}
          <span className="text-xl text-forest-900/40">/100</span>
        </p>
      </div>
      <div className="mt-6 space-y-5 rounded-[28px] bg-forest-900 p-7 text-sand-50 sm:p-10">
        {rows.map(([l, v], i) => (
          <div key={l}>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-sand-100/70">{l}</span>
              <span>{v}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: i * 0.12, ease }} className="h-full rounded-full bg-gradient-to-r from-moss to-sand-300" />
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

function Lightbox({ images, index, setIndex, title }) {
  const open = index >= 0
  const go = (d) => setIndex((i) => (i + d + images.length) % images.length)
  return (
    <Modal open={open} onClose={() => setIndex(-1)} className="max-w-6xl !bg-forest-950">
      {open && (
        <div
          className="relative"
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img key={index} src={img(images[index], 1800)} alt={`${title} photo ${index + 1}`} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="max-h-[80vh] w-full object-contain" />
          </AnimatePresence>
          <button onClick={() => go(-1)} aria-label="Previous photo" className="glass absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full text-sand-50">
            <ChevronLeft />
          </button>
          <button onClick={() => go(1)} aria-label="Next photo" className="glass absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full text-sand-50">
            <ChevronRight />
          </button>
          <div className="flex justify-center gap-2 p-4">
            {images.map((src, i) => (
              <button key={src} onClick={() => setIndex(i)} className={`h-14 w-20 overflow-hidden rounded-lg transition ${i === index ? 'ring-2 ring-sand-200' : 'opacity-50'}`}>
                <img src={img(src, 200)} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </Modal>
  )
}
