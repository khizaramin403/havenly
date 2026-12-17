import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { RingsScene } from '../components/three/Scenes'
import { Button, Checkbox, Chips, RangeSlider, Select, Stepper, Tabs } from '../components/ui/Controls'
import { Drawer } from '../components/ui/Overlays'
import PropertyCard from '../components/PropertyCard'
import { CITIES, properties, TYPES } from '../data/properties'

const PER_PAGE = 6
const SALE_MAX = 6_000_000
const RENT_MAX = 10_000

const fmt = (status) => (v) => (status === 'rent' ? `$${v.toLocaleString()}` : v >= 1e6 ? `$${(v / 1e6).toFixed(1)}M` : `$${Math.round(v / 1000)}K`)

const defaults = (params) => {
  const status = params.get('status') || 'all'
  return {
    q: params.get('q') || '',
    status,
    city: params.get('city') || '',
    types: params.get('type') ? [params.get('type')] : [],
    beds: +(params.get('beds') || 0),
    baths: 0,
    price: [0, status === 'rent' ? RENT_MAX : SALE_MAX],
    eco: false,
  }
}

export default function Properties() {
  const [params, setParams] = useSearchParams()
  const [f, setF] = useState(() => defaults(params))
  const [sort, setSort] = useState('newest')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [drawer, setDrawer] = useState(false)

  useEffect(() => setPage(1), [f, sort])
  // keep URL shareable
  useEffect(() => {
    const q = new URLSearchParams()
    if (f.status !== 'all') q.set('status', f.status)
    if (f.city) q.set('city', f.city)
    if (f.types.length === 1) q.set('type', f.types[0])
    if (f.beds) q.set('beds', f.beds)
    if (f.q) q.set('q', f.q)
    setParams(q, { replace: true })
  }, [f, setParams])

  const set = (k) => (v) =>
    setF((s) => {
      const n = { ...s, [k]: v }
      if (k === 'status') n.price = [0, v === 'rent' ? RENT_MAX : SALE_MAX]
      return n
    })

  const results = useMemo(() => {
    let r = properties.filter((p) => {
      if (f.status !== 'all' && p.status !== f.status) return false
      if (f.city && p.city !== f.city) return false
      if (f.types.length && !f.types.includes(p.type)) return false
      if (p.beds < f.beds || p.baths < f.baths) return false
      if (f.status !== 'all' && (p.price < f.price[0] || p.price > f.price[1])) return false
      if (f.eco && p.eco < 80) return false
      if (f.q) {
        const s = `${p.title} ${p.location} ${p.type} ${p.description}`.toLowerCase()
        if (!s.includes(f.q.toLowerCase())) return false
      }
      return true
    })
    const sorters = {
      newest: (a, b) => a.listedDays - b.listedDays,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      area: (a, b) => b.area - a.area,
      eco: (a, b) => b.eco - a.eco,
    }
    return [...r].sort(sorters[sort])
  }, [f, sort])

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const activeCount = [f.city, f.types.length, f.beds, f.baths, f.eco, f.status !== 'all'].filter(Boolean).length
  const reset = () => setF({ q: '', status: 'all', city: '', types: [], beds: 0, baths: 0, price: [0, SALE_MAX], eco: false })

  const filters = (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-900/50">Listing</p>
        <Tabs tabs={[{ value: 'all', label: 'All' }, { value: 'sale', label: 'Buy' }, { value: 'rent', label: 'Rent' }]} value={f.status} onChange={set('status')} />
      </div>
      <Select label="Region" value={f.city} onChange={set('city')} options={[{ value: '', label: 'All regions' }, ...CITIES.map((c) => ({ value: c.split(',')[0], label: c }))]} />
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-900/50">Home type</p>
        <Chips multiple options={TYPES} value={f.types} onChange={set('types')} />
      </div>
      <AnimatePresence initial={false}>
        {f.status !== 'all' && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-900/50">{f.status === 'rent' ? 'Monthly rent' : 'Price'}</p>
            <RangeSlider
              min={0}
              max={f.status === 'rent' ? RENT_MAX : SALE_MAX}
              step={f.status === 'rent' ? 100 : 50000}
              value={f.price}
              onChange={set('price')}
              format={fmt(f.status)}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-900/50">Rooms</p>
        <Stepper label="Bedrooms" value={f.beds} onChange={set('beds')} max={6} />
        <Stepper label="Bathrooms" value={f.baths} onChange={set('baths')} max={6} />
      </div>
      <Checkbox checked={f.eco} onChange={set('eco')} label="Eco Index 80+ only" />
    </div>
  )

  return (
    <>
      <PageHeader eyebrow={`${properties.length} curated homes`} title="Find your clearing" italic={[2]} scene={<RingsScene />}>
        <div className="mt-10 flex max-w-2xl items-center gap-2 rounded-full border border-sand-100/15 bg-white/5 p-1.5 backdrop-blur-xl">
          <Search size={18} className="ml-4 shrink-0 text-sand-200/60" />
          <input
            value={f.q}
            onChange={(e) => set('q')(e.target.value)}
            placeholder="Search by name, region or feature…"
            aria-label="Search properties"
            className="min-w-0 flex-1 bg-transparent py-3 text-sand-50 outline-none placeholder:text-sand-200/40"
          />
          {f.q && (
            <button onClick={() => set('q')('')} aria-label="Clear search" className="grid size-9 place-items-center rounded-full hover:bg-white/10">
              <X size={16} />
            </button>
          )}
        </div>
      </PageHeader>

      <section className="bg-sand-50 py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[300px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-[28px] bg-white p-7 ring-1 ring-forest-900/5">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-2xl">Filters</h2>
                {activeCount > 0 && (
                  <button onClick={reset} className="text-sm text-forest-700 underline-offset-4 hover:underline">
                    Reset
                  </button>
                )}
              </div>
              {filters}
            </div>
          </aside>

          <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <p className="text-forest-900/60">
                <span className="font-display text-2xl text-forest-950">{results.length}</span> homes found
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setDrawer(true)} className="relative flex h-12 items-center gap-2 rounded-2xl border border-forest-900/10 bg-white px-4 text-sm lg:hidden">
                  <SlidersHorizontal size={16} /> Filters
                  {activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-clay text-[10px] font-bold text-white">{activeCount}</span>}
                </button>
                <Select
                  className="w-48"
                  value={sort}
                  onChange={setSort}
                  options={[
                    { value: 'newest', label: 'Newest first' },
                    { value: 'price-asc', label: 'Price: low to high' },
                    { value: 'price-desc', label: 'Price: high to low' },
                    { value: 'area', label: 'Largest first' },
                    { value: 'eco', label: 'Eco Index' },
                  ]}
                />
                <div className="hidden rounded-2xl border border-forest-900/10 bg-white p-1 sm:flex">
                  {[
                    ['grid', LayoutGrid],
                    ['list', List],
                  ].map(([v, I]) => (
                    <button key={v} onClick={() => setView(v)} aria-label={`${v} view`} aria-pressed={view === v} className={`grid size-10 place-items-center rounded-xl transition ${view === v ? 'bg-forest-800 text-sand-50' : 'text-forest-900/60'}`}>
                      <I size={17} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="grid place-items-center rounded-[28px] border border-dashed border-forest-900/20 py-24 text-center">
                <p className="font-display text-3xl">No homes match, yet.</p>
                <p className="mt-2 text-forest-900/60">Try widening your filters.</p>
                <Button variant="outline" className="mt-6" onClick={reset}>
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className={view === 'grid' ? 'grid gap-6 sm:grid-cols-2 xl:grid-cols-3' : 'grid gap-5'}>
                {shown.map((p, i) => (
                  <PropertyCard key={`${p.id}-${view}`} p={p} index={i} layout={view} />
                ))}
              </div>
            )}

            {pages > 1 && (
              <nav className="mt-14 flex items-center justify-center gap-2" aria-label="Pagination">
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => {
                      setPage(n)
                      window.__lenis?.scrollTo(400)
                    }}
                    aria-current={n === page}
                    className={`grid size-12 place-items-center rounded-full text-sm font-medium transition ${n === page ? 'bg-forest-800 text-sand-50' : 'border border-forest-900/15 hover:bg-forest-900/5'}`}
                  >
                    {n}
                  </button>
                ))}
              </nav>
            )}
          </div>
        </div>
      </section>

      <Drawer open={drawer} onClose={() => setDrawer(false)} side="bottom">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest-900/10 bg-sand-50 px-6 py-5">
          <h2 className="font-display text-2xl">Filters</h2>
          <button onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-10 place-items-center rounded-full bg-forest-900/5">
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{filters}</div>
        <div className="sticky bottom-0 flex gap-3 border-t border-forest-900/10 bg-sand-50 p-5">
          <Button variant="outline" className="flex-1" onClick={reset}>
            Reset
          </Button>
          <Button className="flex-1" onClick={() => setDrawer(false)}>
            Show {results.length} homes
          </Button>
        </div>
      </Drawer>
    </>
  )
}
