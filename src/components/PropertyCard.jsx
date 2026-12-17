import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Bath, BedDouble, Heart, Leaf, MapPin, Ruler } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatPrice, img } from '../data/properties'
import { TiltCard } from './ui/Motion'

export function FavButton({ id, className = '' }) {
  const { favorites, toggleFavorite } = useApp()
  const on = favorites.includes(id)
  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(id)
      }}
      aria-label={on ? 'Remove from saved' : 'Save home'}
      aria-pressed={on}
      className={`grid size-10 place-items-center rounded-full backdrop-blur-md transition ${on ? 'bg-clay text-white' : 'bg-white/80 text-forest-900 hover:bg-white'} ${className}`}
    >
      <Heart size={17} fill={on ? 'currentColor' : 'none'} />
    </motion.button>
  )
}

export default function PropertyCard({ p, layout = 'grid', index = 0 }) {
  if (layout === 'list')
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to={`/properties/${p.id}`} className="group grid overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-forest-900/5 transition hover:shadow-xl sm:grid-cols-[300px_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
            <img src={img(p.images[0], 700)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <FavButton id={p.id} className="absolute right-3 top-3" />
          </div>
          <div className="flex flex-col justify-between gap-4 p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium">{p.type}</span>
                <span className="text-xs text-forest-900/50">Listed {p.listedDays}d ago</span>
              </div>
              <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-forest-900/60">
                <MapPin size={14} /> {p.location}
              </p>
              <p className="mt-3 line-clamp-2 text-sm text-forest-900/70">{p.description}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-forest-900/10 pt-4">
              <Specs p={p} />
              <span className="font-display text-2xl text-forest-700">{formatPrice(p.price, p.status)}</span>
            </div>
          </div>
        </Link>
      </motion.div>
    )

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard max={6} className="h-full rounded-[28px]">
        <Link to={`/properties/${p.id}`} className="group block h-full overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-forest-900/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-forest-900/10">
          <div className="relative aspect-[4/3.2] overflow-hidden">
            <img src={img(p.images[0], 800)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 via-transparent to-transparent" />
            <div className="absolute left-3 top-3 flex gap-2">
              <span className="rounded-full bg-forest-950/70 px-3 py-1.5 text-xs font-medium text-sand-50 backdrop-blur-md">
                {p.status === 'rent' ? 'For rent' : 'For sale'}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-sand-50/85 px-2.5 py-1.5 text-xs font-medium backdrop-blur-md">
                <Leaf size={12} className="text-forest-600" /> {p.eco}
              </span>
            </div>
            <FavButton id={p.id} className="absolute right-3 top-3" />
            <span className="absolute bottom-3 right-3 grid size-11 translate-y-3 place-items-center rounded-full bg-sand-50 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={18} />
            </span>
            <p className="absolute bottom-3 left-4 font-display text-2xl text-sand-50">{formatPrice(p.price, p.status)}</p>
          </div>
          <div className="p-5">
            <h3 className="font-display text-xl">{p.title}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-forest-900/55">
              <MapPin size={14} /> {p.location}
            </p>
            <div className="mt-4 border-t border-forest-900/10 pt-4">
              <Specs p={p} />
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  )
}

export function Specs({ p, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-x-4 gap-y-2 text-sm text-forest-900/70 ${className}`}>
      <span className="flex items-center gap-1.5">
        <BedDouble size={15} /> {p.beds} beds
      </span>
      <span className="flex items-center gap-1.5">
        <Bath size={15} /> {p.baths} baths
      </span>
      <span className="flex items-center gap-1.5">
        <Ruler size={15} /> {p.area.toLocaleString()} ft²
      </span>
    </div>
  )
}
