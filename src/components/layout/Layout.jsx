import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, AtSign, Globe, Heart, LogOut, Menu, Send, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { Drawer, Modal } from '../ui/Overlays'
import { Button, Field, Tabs, Checkbox } from '../ui/Controls'
import { Magnetic } from '../ui/Motion'
import { img, PHOTOS } from '../../data/properties'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/agents', label: 'Agents' },
  { to: '/journal', label: 'Journal' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label="Havenly home">
      <svg viewBox="0 0 40 40" className="size-8" aria-hidden>
        <rect width="40" height="40" rx="12" fill="currentColor" opacity=".12" />
        <path d="M9 30V18.5L20 10l11 8.5V30h-7.5v-7.5h-7V30z" fill="currentColor" />
        <circle cx="20" cy="17" r="2" fill="#c08a5b" />
      </svg>
      <span className="font-display text-2xl tracking-tight">Havenly</span>
    </Link>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-clay" />
}

export function Navbar() {
  const { favorites, setAuthOpen, user, setUser, toast } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    let last = 0
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > last && y > 400)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [loc.pathname])

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[80] px-3 pt-3 sm:px-5"
      >
        <div
          className={`mx-auto flex max-w-[1320px] items-center justify-between rounded-full px-4 py-2.5 text-sand-50 transition-all duration-500 sm:px-6 ${
            scrolled ? 'border border-white/10 bg-forest-950/75 shadow-2xl shadow-forest-950/20 backdrop-blur-xl' : 'border border-transparent'
          }`}
        >
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm transition-colors ${isActive ? 'text-sand-50' : 'text-sand-100/65 hover:text-sand-50'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                    )}
                    {n.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/favorites" aria-label="Saved homes" className="relative grid size-10 place-items-center rounded-full transition hover:bg-white/10">
              <Heart size={18} />
              <AnimatePresence>
                {favorites.length > 0 && (
                  <motion.span
                    key={favorites.length}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-clay text-[10px] font-bold text-white"
                  >
                    {favorites.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            {user ? (
              <button
                onClick={() => {
                  setUser(null)
                  toast('Signed out')
                }}
                className="hidden items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-sm sm:flex"
                title="Sign out"
              >
                <span className="grid size-8 place-items-center rounded-full bg-clay font-semibold">{user.name[0]}</span>
                {user.name.split(' ')[0]}
                <LogOut size={14} className="opacity-60" />
              </button>
            ) : (
              <button onClick={() => setAuthOpen(true)} className="hidden rounded-full px-4 py-2 text-sm text-sand-100/80 transition hover:text-sand-50 sm:block">
                Sign in
              </button>
            )}
            <div className="hidden md:block"><Magnetic>
              <Button to="/contact" variant="sand" size="sm" icon={<ArrowUpRight size={16} />}>
                Book a visit
              </Button>
            </Magnetic></div>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full bg-white/10 lg:hidden">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}

function MobileMenu({ open, onClose }) {
  const { setAuthOpen, user } = useApp()
  const nav = useNavigate()
  return (
    <Drawer open={open} onClose={onClose} dark className="flex flex-col">
      <div className="flex items-center justify-between p-6">
        <Logo />
        <button onClick={onClose} aria-label="Close menu" className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:rotate-90">
          <X size={18} />
        </button>
      </div>
      <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
        {NAV.map((n, i) => (
          <motion.div key={n.to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <NavLink
              to={n.to}
              end={n.to === '/'}
              onClick={onClose}
              className={({ isActive }) => `flex items-baseline gap-4 py-2 font-display text-5xl tracking-tight ${isActive ? 'text-clay italic' : 'text-sand-50'}`}
            >
              <span className="font-sans text-xs text-sand-200/40">0{i + 1}</span>
              {n.label}
            </NavLink>
          </motion.div>
        ))}
      </nav>
      <div className="space-y-3 p-6">
        {!user && (
          <Button
            variant="outline-light"
            className="w-full"
            onClick={() => {
              onClose()
              setAuthOpen(true)
            }}
          >
            Sign in
          </Button>
        )}
        <Button
          variant="sand"
          className="w-full"
          onClick={() => {
            onClose()
            nav('/contact')
          }}
        >
          Book a visit
        </Button>
        <p className="pt-4 text-center text-xs text-sand-200/40">hello@havenly.studio · +351 21 555 0100</p>
      </div>
    </Drawer>
  )
}

export function AuthModal() {
  const { authOpen, setAuthOpen, setUser, toast } = useApp()
  const [mode, setMode] = useState('signin')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (mode === 'signup' && form.name.trim().length < 2) er.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address'
    if (form.password.length < 6) er.password = 'Use at least 6 characters'
    setErrors(er)
    if (Object.keys(er).length) return
    setLoading(true)
    setTimeout(() => {
      const name = mode === 'signup' ? form.name : form.email.split('@')[0].replace(/^\w/, (c) => c.toUpperCase())
      setUser({ name, email: form.email })
      setLoading(false)
      setAuthOpen(false)
      setForm({ name: '', email: '', password: '' })
      toast(`Welcome${mode === 'signup' ? '' : ' back'}, ${name.split(' ')[0]}`, 'success')
    }, 900)
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <Modal open={authOpen} onClose={() => setAuthOpen(false)} className="max-w-4xl">
      <div className="grid md:grid-cols-2">
        <div className="relative hidden overflow-hidden md:block">
          <img src={img(PHOTOS.cabin1, 900)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
          <div className="absolute bottom-0 p-8 text-sand-50">
            <p className="font-display text-3xl leading-tight">
              Save homes, book visits and get <span className="italic text-sand-300">first look</span> at new listings.
            </p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4 p-7 sm:p-10" noValidate>
          <h2 className="font-display text-3xl">{mode === 'signin' ? 'Welcome back' : 'Create account'}</h2>
          <Tabs
            tabs={[
              { value: 'signin', label: 'Sign in' },
              { value: 'signup', label: 'Sign up' },
            ]}
            value={mode}
            onChange={(m) => {
              setMode(m)
              setErrors({})
            }}
          />
          <AnimatePresence initial={false}>
            {mode === 'signup' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <Field label="Full name" value={form.name} onChange={set('name')} error={errors.name} placeholder="Jane Doe" autoComplete="name" />
              </motion.div>
            )}
          </AnimatePresence>
          <Field label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} placeholder="you@example.com" autoComplete="email" />
          <Field label="Password" type="password" value={form.password} onChange={set('password')} error={errors.password} placeholder="••••••••" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} />
          <div className="flex items-center justify-between">
            <Checkbox checked={remember} onChange={setRemember} label="Remember me" />
            <button type="button" onClick={() => toast('Reset link sent (demo)')} className="text-sm text-forest-700 underline-offset-4 hover:underline">
              Forgot password?
            </button>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </Button>
          <p className="text-center text-xs text-forest-900/50">Demo only. No data leaves your browser.</p>
        </form>
      </div>
    </Modal>
  )
}

export function Footer() {
  const { toast } = useApp()
  const [email, setEmail] = useState('')
  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-sand-100">
      <div className="container-x relative z-[2] pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="h-display text-4xl sm:text-5xl">
              Letters from <span className="italic text-sand-300">the quiet side</span> of real estate.
            </p>
            <form
              className="mt-8 flex max-w-md gap-2 rounded-full border border-sand-100/15 p-1.5"
              onSubmit={(e) => {
                e.preventDefault()
                if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Please enter a valid email')
                toast('You’re on the list. Welcome to Havenly.', 'success')
                setEmail('')
              }}
            >
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Your email"
                aria-label="Email for newsletter"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-sand-200/40"
              />
              <Button variant="sand" size="sm">
                Subscribe
              </Button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <FooterCol title="Explore" links={NAV.slice(1, 4)} />
            <FooterCol title="Company" links={[{ to: '/about', label: 'Our story' }, { to: '/contact', label: 'Contact' }, { to: '/favorites', label: 'Saved homes' }]} />
            <div>
              <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-sand-200/50">Studio</h4>
              <p className="text-sm leading-relaxed text-sand-100/70">
                Rua das Flores 28
                <br />
                Lisbon, Portugal
                <br />
                hello@havenly.studio
              </p>
              <div className="mt-5 flex gap-2">
                {[AtSign, Globe, Send].map((I, i) => (
                  <a key={i} href="#" aria-label="Social link" className="grid size-10 place-items-center rounded-full border border-sand-100/15 transition hover:bg-sand-100 hover:text-forest-950">
                    <I size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-sand-100/10 py-6 text-xs text-sand-200/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Havenly Estates. Portfolio concept.</p>
          <p>Designed & built with React, Three.js & Framer Motion</p>
        </div>
      </div>
      <motion.p
        initial={{ y: '40%' }}
        whileInView={{ y: '0%' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-[2] select-none text-center font-display text-[24vw] leading-[0.75] tracking-[-0.05em] text-sand-100/[0.06]"
      >
        Havenly
      </motion.p>
    </footer>
  )
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-sand-200/50">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.to + l.label}>
            <Link to={l.to} className="text-sm text-sand-100/75 transition hover:text-sand-50">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Dark page header used by inner pages, with a 3D background */
export function PageHeader({ eyebrow, title, italic = [], children, scene }) {
  return (
    <section className="grain relative overflow-hidden bg-forest-950 pb-20 pt-40 text-sand-50 sm:pb-24 sm:pt-48">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(63,122,88,.35),transparent_60%)]" />
      {scene && <div className="absolute inset-0 opacity-90 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">{scene}</div>}
      <div className="container-x relative z-[2]">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow text-sand-300">
          {eyebrow}
        </motion.p>
        <h1 className="h-display mt-5 max-w-4xl text-5xl sm:text-7xl lg:text-8xl">
          {title.split(' ').map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-top">
              <motion.span
                className={`inline-block ${italic.includes(i) ? 'italic text-sand-300' : ''}`}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        {children}
      </div>
    </section>
  )
}
