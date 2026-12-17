import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { RingsScene } from '../components/three/Scenes'
import { Chips } from '../components/ui/Controls'
import { img } from '../data/properties'
import { posts } from '../data/content'

export default function Journal() {
  const cats = ['All', ...new Set(posts.map((p) => p.cat))]
  const [cat, setCat] = useState('All')
  const list = posts.filter((p) => cat === 'All' || p.cat === cat)
  return (
    <>
      <PageHeader eyebrow="The Havenly Journal" title="Notes on calm living" italic={[3]} scene={<RingsScene />} />
      <section className="bg-sand-50 py-14 sm:py-20">
        <div className="container-x">
          <Chips options={cats} value={cat} onChange={(v) => setCat(v || 'All')} />
          <motion.div layout className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, delay: i * 0.05 }} className={i === 0 && cat === 'All' ? 'sm:col-span-2' : ''}>
                  <Link to={`/journal/${p.slug}`} className="group block">
                    <div className={`relative overflow-hidden rounded-[28px] ${i === 0 && cat === 'All' ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                      <img src={img(p.cover, 1100)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />
                      <span className="absolute left-4 top-4 rounded-full bg-sand-50/90 px-3 py-1 text-xs font-medium backdrop-blur">{p.cat}</span>
                      <span className="absolute bottom-4 right-4 grid size-12 translate-y-2 place-items-center rounded-full bg-sand-50 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <p className="mt-5 text-sm text-forest-900/50">
                      {p.date} · {p.read} min read
                    </p>
                    <h2 className="mt-2 font-display text-2xl leading-snug transition group-hover:text-forest-600 sm:text-3xl">{p.title}</h2>
                    <p className="mt-2 line-clamp-2 text-forest-900/65">{p.excerpt}</p>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
