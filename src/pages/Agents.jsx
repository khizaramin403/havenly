import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Languages, Mail, Phone, Search, Star } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { RingsScene } from '../components/three/Scenes'
import { Button, Field, Select } from '../components/ui/Controls'
import { Modal } from '../components/ui/Overlays'
import { TiltCard } from '../components/ui/Motion'
import PropertyCard from '../components/PropertyCard'
import { agents } from '../data/content'
import { properties } from '../data/properties'
import { useApp } from '../context/AppContext'

export default function Agents() {
  const [q, setQ] = useState('')
  const [city, setCity] = useState('')
  const [sel, setSel] = useState(null)
  const list = useMemo(
    () => agents.filter((a) => (!city || a.city === city) && `${a.name} ${a.role} ${a.city} ${a.langs.join(' ')}`.toLowerCase().includes(q.toLowerCase())),
    [q, city],
  )
  return (
    <>
      <PageHeader eyebrow="Our advisors" title="People who know the land" italic={[4]} scene={<RingsScene />}>
        <p className="mt-6 max-w-xl text-sand-100/70">Six advisors across eight regions. Each one lives where they sell, so they know the trails, schools and the best bakery nearby.</p>
      </PageHeader>
      <section className="bg-sand-50 py-14 sm:py-20">
        <div className="container-x">
          <div className="mb-10 grid gap-3 sm:grid-cols-[1fr_240px]">
            <div className="relative">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-900/40" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, region or language" aria-label="Search advisors" className="field !pl-11" />
            </div>
            <Select value={city} onChange={setCity} options={[{ value: '', label: 'All regions' }, ...agents.map((a) => a.city)]} />
          </div>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((a, i) => (
                <motion.div key={a.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, delay: i * 0.05 }}>
                  <TiltCard max={7} className="rounded-[28px]">
                    <button onClick={() => setSel(a)} className="group block w-full overflow-hidden rounded-[28px] bg-white text-left ring-1 ring-forest-900/5">
                      <div className="relative aspect-[4/4.2] overflow-hidden">
                        <img src={a.photo} alt={a.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent" />
                        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-sand-50">
                          <div>
                            <p className="font-display text-3xl">{a.name}</p>
                            <p className="text-sm text-sand-100/75">
                              {a.role} · {a.city}
                            </p>
                          </div>
                          <span className="flex items-center gap-1 rounded-full bg-sand-50 px-2.5 py-1 text-xs font-semibold text-forest-950">
                            <Star size={12} className="fill-clay text-clay" /> {a.rating}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 divide-x divide-forest-900/10 p-5 text-center">
                        <Stat v={a.sales} l="Homes sold" />
                        <Stat v={a.years} l="Years" />
                        <Stat v={a.langs.length} l="Languages" />
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {list.length === 0 && <p className="py-20 text-center font-display text-2xl text-forest-900/50">No advisors match that search.</p>}
        </div>
      </section>
      <AgentModal agent={sel} onClose={() => setSel(null)} />
    </>
  )
}

const Stat = ({ v, l }) => (
  <div>
    <p className="font-display text-2xl">{v}</p>
    <p className="text-xs text-forest-900/50">{l}</p>
  </div>
)

function AgentModal({ agent, onClose }) {
  const { toast } = useApp()
  const [msg, setMsg] = useState('')
  const listings = agent ? properties.filter((p) => p.agentId === agent.id).slice(0, 2) : []
  return (
    <Modal open={!!agent} onClose={onClose} className="max-w-4xl">
      {agent && (
        <div className="grid md:grid-cols-[320px_1fr]">
          <img src={agent.photo} alt={agent.name} className="h-72 w-full object-cover md:h-full" />
          <div className="p-7 sm:p-10">
            <p className="eyebrow text-forest-600">{agent.role}</p>
            <h2 className="mt-3 font-display text-4xl">{agent.name}</h2>
            <p className="mt-4 leading-relaxed text-forest-900/70">{agent.bio}</p>
            <div className="mt-5 space-y-2 text-sm">
              <a href={`tel:${agent.phone}`} className="flex items-center gap-2 hover:underline">
                <Phone size={15} /> {agent.phone}
              </a>
              <a href={`mailto:${agent.email}`} className="flex items-center gap-2 hover:underline">
                <Mail size={15} /> {agent.email}
              </a>
              <p className="flex items-center gap-2">
                <Languages size={15} /> {agent.langs.join(', ')}
              </p>
            </div>
            <form
              className="mt-6 space-y-3"
              onSubmit={(e) => {
                e.preventDefault()
                if (msg.trim().length < 5) return toast('Write a short message first')
                toast(`Message sent to ${agent.name.split(' ')[0]}`, 'success')
                setMsg('')
                onClose()
              }}
            >
              <Field textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={`Hi ${agent.name.split(' ')[0]}, I'm interested in…`} aria-label="Message" />
              <Button type="submit" className="w-full">
                Send message
              </Button>
            </form>
            {listings.length > 0 && (
              <>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-forest-900/50">Current listings</p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {listings.map((p) => (
                    <PropertyCard key={p.id} p={p} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
