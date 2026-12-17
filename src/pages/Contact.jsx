import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { OrbScene } from '../components/three/Scenes'
import { Accordion, Button, Checkbox, Chips, Field, Select } from '../components/ui/Controls'
import { Reveal } from '../components/ui/Motion'
import { faqs, offices } from '../data/content'
import { CITIES } from '../data/properties'
import { useApp } from '../context/AppContext'

const empty = { name: '', email: '', phone: '', region: '', budget: '', interest: [], message: '', consent: false }

export default function Contact() {
  const { toast } = useApp()
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v?.target ? v.target.value : v }))

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Please tell us your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email'
    if (f.phone && !/^[+\d\s()-]{7,}$/.test(f.phone)) er.phone = 'That phone number looks off'
    if (f.message.trim().length < 10) er.message = 'A few more words, please (10+ characters)'
    if (!f.consent) er.consent = 'Please accept so we can reply'
    setErr(er)
    if (Object.keys(er).length) return toast('Please check the highlighted fields')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      toast('Message sent. We’ll reply within one working day.', 'success')
    }, 1000)
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s find your clearing" italic={[3]} scene={<OrbScene />}>
        <p className="mt-6 max-w-xl text-sand-100/70">Tell us a little about how you want to live. An advisor will reply within one working day. Usually sooner.</p>
      </PageHeader>

      <section className="bg-sand-50 py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="rounded-[32px] bg-white p-7 ring-1 ring-forest-900/5 sm:p-12">
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center py-16 text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="grid size-20 place-items-center rounded-full bg-forest-800 text-sand-50">
                  <Check size={36} />
                </motion.span>
                <h2 className="mt-8 font-display text-4xl">Thank you, {f.name.split(' ')[0]}.</h2>
                <p className="mt-3 max-w-md text-forest-900/65">We’ve received your message and an advisor{f.region ? ` for ${f.region}` : ''} will be in touch at {f.email}.</p>
                <Button
                  variant="outline"
                  className="mt-8"
                  onClick={() => {
                    setF(empty)
                    setSent(false)
                  }}
                >
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-6">
                <h2 className="font-display text-4xl">Send us a note</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name *" value={f.name} onChange={set('name')} error={err.name} placeholder="Jane Doe" autoComplete="name" />
                  <Field label="Email *" type="email" value={f.email} onChange={set('email')} error={err.email} placeholder="you@example.com" autoComplete="email" />
                  <Field label="Phone" type="tel" value={f.phone} onChange={set('phone')} error={err.phone} placeholder="+1 555 000 0000" autoComplete="tel" />
                  <Select label="Region of interest" value={f.region} onChange={set('region')} placeholder="Choose a region" options={CITIES.map((c) => c.split(',')[0])} />
                </div>
                <div>
                  <p className="mb-2 text-xs font-medium text-forest-900/60">I’m interested in</p>
                  <Chips multiple options={['Buying', 'Renting', 'Selling', 'Investing', 'Just exploring']} value={f.interest} onChange={set('interest')} />
                </div>
                <Select label="Budget" value={f.budget} onChange={set('budget')} placeholder="Select a range" options={['Under $1M', '$1M – $2M', '$2M – $4M', '$4M+', 'Rental: under $5K/mo', 'Rental: $5K+/mo']} />
                <Field textarea label="Message *" value={f.message} onChange={set('message')} error={err.message} placeholder="Tell us about the home you’re dreaming of…" />
                <div>
                  <Checkbox checked={f.consent} onChange={set('consent')} label="I agree to Havenly contacting me about my enquiry." />
                  {err.consent && <p className="mt-1.5 text-xs text-red-500">{err.consent}</p>}
                </div>
                <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                  {loading ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            {[
              [Mail, 'Email', 'hello@havenly.studio'],
              [Phone, 'Phone', '+351 21 555 0100'],
              [Clock, 'Hours', 'Mon–Sat · 9:00–18:00 local'],
            ].map(([I, l, v]) => (
              <Reveal key={l} className="flex items-center gap-4 rounded-2xl bg-forest-900 p-5 text-sand-50">
                <span className="grid size-12 place-items-center rounded-xl bg-white/10">
                  <I size={20} />
                </span>
                <div>
                  <p className="text-xs text-sand-200/60">{l}</p>
                  <p className="font-medium">{v}</p>
                </div>
              </Reveal>
            ))}
            {offices.map((o) => (
              <Reveal key={o.city} className="rounded-2xl bg-white p-6 ring-1 ring-forest-900/5">
                <p className="font-display text-2xl">{o.city}</p>
                <p className="mt-2 flex gap-2 text-sm text-forest-900/65">
                  <MapPin size={15} className="mt-0.5 shrink-0" /> {o.addr}
                </p>
                <p className="mt-1 flex gap-2 text-sm text-forest-900/65">
                  <Phone size={15} className="mt-0.5 shrink-0" /> {o.phone}
                </p>
              </Reveal>
            ))}
          </aside>
        </div>
      </section>

      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-display text-5xl sm:text-6xl">
            Common <span className="italic text-forest-600">questions</span>
          </h2>
          <Accordion items={faqs} />
        </div>
      </section>
    </>
  )
}
