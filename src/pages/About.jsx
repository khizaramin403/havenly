import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, HeartHandshake, Leaf, Mountain, Sun } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { TerrainScene } from '../components/three/Scenes'
import { Button } from '../components/ui/Controls'
import { CountUp, ImageReveal, ParallaxImg, Reveal, ScrollText, SplitText } from '../components/ui/Motion'
import { img, PHOTOS } from '../data/properties'
import { agents } from '../data/content'

const timeline = [
  ['2014', 'Founded in Lisbon', 'Two architects and a surveyor start selling homes they would want to live in.'],
  ['2017', 'The Eco Index', 'We begin scoring every home for energy, water, materials and landscape.'],
  ['2020', '3D-first listings', 'Every Havenly home gets a walkable 3D model before it goes live.'],
  ['2023', 'Three continents', 'New studios in Cape Town and Vancouver, and partners in Bali and Japan.'],
  ['2026', '1,240 homes placed', 'And 1 tree planted for every square metre sold, now over 4 million.'],
]

export default function About() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="We sell homes the way we’d want to buy one" italic={[6, 7]} scene={<TerrainScene />} />

      <section className="bg-sand-50 py-24 sm:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <ScrollText className="h-display text-4xl leading-tight sm:text-5xl" text="Havenly began with a simple frustration. Listings told us everything about a house except how it would feel to live there. So we built a studio that starts with feeling: light, quiet, air and the land around it." />
          <div className="grid grid-cols-2 gap-4">
            <ParallaxImg src={img(PHOTOS.forest, 800)} className="aspect-[3/4] rounded-[28px]" />
            <ParallaxImg src={img(PHOTOS.living3, 800)} className="mt-16 aspect-[3/4] rounded-[28px]" amount={18} />
          </div>
        </div>
      </section>

      <section className="grain bg-forest-950 py-24 text-sand-50 sm:py-32">
        <div className="container-x grid grid-cols-2 gap-10 lg:grid-cols-4">
          {[
            [1240, '+', 'Homes placed'],
            [4, 'M', 'Trees planted'],
            [11, '', 'Languages spoken'],
            [98, '%', 'Would refer us'],
          ].map(([n, s, l], i) => (
            <Reveal key={l} delay={i * 0.08}>
              <p className="font-display text-6xl text-sand-200 sm:text-7xl">
                <CountUp to={n} suffix={s} />
              </p>
              <p className="mt-2 text-sand-100/60">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand-50 py-24 sm:py-36">
        <div className="container-x">
          <p className="eyebrow text-forest-600">What we value</p>
          <h2 className="h-display mt-5 max-w-3xl text-5xl sm:text-7xl">
            <SplitText text="Four things we won’t compromise on" italic={[3]} />
          </h2>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Sun, 'Light', 'Homes with good daylight in the rooms you actually use.'],
              [Leaf, 'Honest materials', 'Timber, stone and lime. Materials that age well and can be repaired.'],
              [Mountain, 'Landscape fit', 'Homes that belong to their site instead of fighting it.'],
              [HeartHandshake, 'Fair dealing', 'Clear fees, honest pricing and no pressure, ever.'],
            ].map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="group rounded-[28px] bg-white p-8 ring-1 ring-forest-900/5 transition duration-500 hover:-translate-y-2 hover:bg-forest-800 hover:text-sand-50">
                <I size={28} className="text-clay" />
                <h3 className="mt-10 font-display text-3xl">{t}</h3>
                <p className="mt-3 text-forest-900/65 transition group-hover:text-sand-100/70">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Timeline />

      <section className="bg-sand-50 py-24 sm:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="h-display text-5xl sm:text-7xl">
              The <span className="italic text-forest-600">studio</span>
            </h2>
            <Button to="/agents" variant="outline" icon={<ArrowUpRight size={16} />}>
              Meet every advisor
            </Button>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {agents.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.06}>
                <ImageReveal src={a.photo} alt={a.name} className="aspect-[3/4] rounded-2xl" />
                <p className="mt-3 font-medium">{a.name}</p>
                <p className="text-sm text-forest-900/55">{a.city}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section className="bg-sand-100 py-24 sm:py-36">
      <div className="container-x">
        <p className="eyebrow text-forest-600">Twelve years</p>
        <h2 className="h-display mt-5 text-5xl sm:text-7xl">
          Slowly, <span className="italic text-forest-600">on purpose</span>
        </h2>
        <div ref={ref} className="relative mt-16 pl-10 sm:pl-0">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-forest-900/15 sm:left-1/2">
            <motion.div style={{ height: h }} className="w-px bg-clay" />
          </div>
          {timeline.map(([y, t, d], i) => (
            <Reveal key={y} className={`relative mb-14 sm:w-1/2 ${i % 2 ? 'sm:ml-auto sm:pl-14' : 'sm:pr-14 sm:text-right'}`}>
              <span className={`absolute top-2 size-3 rounded-full bg-clay ring-8 ring-sand-100 -left-[33px] ${i % 2 ? 'sm:-left-1.5' : 'sm:-right-1.5 sm:left-auto'}`} />
              <p className="font-display text-5xl text-forest-700">{y}</p>
              <h3 className="mt-2 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-forest-900/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
