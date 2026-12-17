import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { img } from '../data/properties'
import { posts } from '../data/content'
import { Reveal } from '../components/ui/Motion'
import NotFound from './NotFound'

export default function Post() {
  const { slug } = useParams()
  const p = posts.find((x) => x.slug === slug)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 200])
  const scale = useTransform(scrollY, [0, 800], [1, 1.15])
  if (!p) return <NotFound />
  const next = posts[(posts.indexOf(p) + 1) % posts.length]
  return (
    <>
      <section className="relative h-[85vh] overflow-hidden bg-forest-950 text-sand-50">
        <motion.img style={{ y, scale }} src={img(p.cover, 2000)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-forest-950/40" />
        <div className="container-x relative flex h-full max-w-4xl flex-col justify-end pb-16">
          <Link to="/journal" className="mb-8 inline-flex items-center gap-2 text-sm text-sand-200/70 hover:text-sand-50">
            <ArrowLeft size={16} /> Journal
          </Link>
          <p className="eyebrow text-sand-300">
            {p.cat} · {p.read} min read
          </p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="h-display mt-5 text-4xl sm:text-6xl lg:text-7xl">
            {p.title}
          </motion.h1>
          <p className="mt-6 text-sand-100/60">Published {p.date} · by the Havenly studio</p>
        </div>
      </section>
      <article className="bg-sand-50 py-20">
        <div className="container-x max-w-3xl space-y-6 text-lg leading-relaxed text-forest-900/80">
          <Reveal as="p" className="font-display text-3xl leading-snug text-forest-950">
            {p.excerpt}
          </Reveal>
          <Reveal as="p">
            When we visit a home for the first time, we don’t start with the floor plan. We stand in the main room and wait. Where does the light fall at this hour? What can you hear? Does the air feel
            still or alive? These first ten minutes tell us more than any spec sheet.
          </Reveal>
          <Reveal as="p">
            The best homes have a quality architects sometimes call “prospect and refuge”: a view out, and a place to retreat. A window seat that looks over a valley. A kitchen that opens to the garden but
            keeps a quiet corner for the morning coffee.
          </Reveal>
          <Reveal as="h2" className="!mt-12 font-display text-4xl text-forest-950">
            What to look for
          </Reveal>
          <Reveal as="ul" className="list-disc space-y-2 pl-6">
            <li>Windows on at least two sides of the main living space.</li>
            <li>Materials you can repair: timber, stone, lime and clay.</li>
            <li>A clear energy story: insulation, heat pump and solar.</li>
            <li>A garden that works with the local climate, not against it.</li>
          </Reveal>
          <Reveal as="p">
            None of this shows up in a listing’s headline numbers. That is why every Havenly home includes our Eco Index and a 3D walkthrough, so you can sense a place before you travel to it.
          </Reveal>
        </div>
        <div className="container-x mt-20 max-w-3xl">
          <Link to={`/journal/${next.slug}`} className="group flex items-center gap-6 rounded-[28px] bg-forest-900 p-5 text-sand-50">
            <img src={img(next.cover, 400)} alt="" className="size-24 rounded-2xl object-cover sm:size-32" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-sand-300">Read next</p>
              <p className="mt-2 font-display text-2xl transition group-hover:text-sand-300">{next.title}</p>
            </div>
          </Link>
        </div>
      </article>
    </>
  )
}
