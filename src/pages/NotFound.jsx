import { ArrowLeft } from 'lucide-react'
import { RingsScene } from '../components/three/Scenes'
import { Button } from '../components/ui/Controls'

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-screen place-items-center overflow-hidden bg-forest-950 text-center text-sand-50">
      <div className="absolute inset-0 opacity-80">
        <RingsScene />
      </div>
      <div className="relative z-[2] px-5">
        <p className="h-display text-[34vw] leading-none text-sand-200/90 sm:text-[16rem]">
          4<span className="italic text-clay">0</span>4
        </p>
        <p className="mt-2 font-display text-3xl">Lost in the woods?</p>
        <p className="mx-auto mt-3 max-w-sm text-sand-100/60">This path doesn’t lead anywhere. Let’s get you back to the clearing.</p>
        <Button to="/" variant="sand" className="mt-8" icon={<ArrowLeft size={16} />}>
          Back home
        </Button>
      </div>
    </section>
  )
}
