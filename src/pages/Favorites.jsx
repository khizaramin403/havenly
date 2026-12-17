import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { Button } from '../components/ui/Controls'
import PropertyCard from '../components/PropertyCard'
import { properties } from '../data/properties'
import { useApp } from '../context/AppContext'

export default function Favorites() {
  const { favorites } = useApp()
  const list = properties.filter((p) => favorites.includes(p.id))
  return (
    <>
      <PageHeader eyebrow={`${list.length} saved`} title="Your saved homes" italic={[1]} />
      <section className="min-h-[50vh] bg-sand-50 py-16">
        <div className="container-x">
          {list.length === 0 ? (
            <div className="grid place-items-center py-20 text-center">
              <span className="grid size-20 place-items-center rounded-full bg-sand-200">
                <Heart size={30} className="text-clay" />
              </span>
              <p className="mt-6 font-display text-3xl">Nothing saved yet</p>
              <p className="mt-2 max-w-sm text-forest-900/60">Tap the heart on any home to keep it here. Saved homes stay in this browser.</p>
              <Button to="/properties" className="mt-8">
                Browse homes
              </Button>
            </div>
          ) : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <motion.div key={p.id} layout exit={{ opacity: 0, scale: 0.9 }}>
                    <PropertyCard p={p} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
