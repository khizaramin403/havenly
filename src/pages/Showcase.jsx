/* Portfolio thumbnail composition — open /showcase at 1600×1000 and screenshot it */

function Frame({ src, w = 1440, h = 900, scale, className = '', style }) {
  return (
    <div className={`overflow-hidden rounded-[18px] border border-white/10 bg-forest-900 shadow-[0_40px_120px_-20px_rgba(0,0,0,.7)] ${className}`} style={{ width: w * scale, height: h * scale, ...style }}>
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-forest-950 px-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-sand-200/25" />
        ))}
        <span className="ml-3 h-3.5 flex-1 rounded-full bg-white/5" />
      </div>
      <iframe title={src} src={src} scrolling="no" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0 }} />
    </div>
  )
}

export default function Showcase() {
  return (
    <div className="grain relative h-[1000px] w-[1600px] overflow-hidden bg-forest-950 text-sand-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_60%,rgba(63,122,88,.45),transparent_60%)]" />
      <div className="absolute left-16 top-16 z-10 max-w-[520px]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 40 40" className="size-12" aria-hidden>
              <rect width="40" height="40" rx="12" fill="#e8dcc4" opacity=".12" />
              <path d="M9 30V18.5L20 10l11 8.5V30h-7.5v-7.5h-7V30z" fill="#e8dcc4" />
              <circle cx="20" cy="17" r="2" fill="#c08a5b" />
            </svg>
            <span className="font-display text-5xl tracking-tight">Havenly</span>
          </div>
          <span className="rounded-full bg-clay px-4 py-1.5 text-sm font-semibold text-white">3D · React · Three.js</span>
        </div>
        <p className="mt-6 max-w-[390px] font-display text-[24px] font-light leading-snug text-sand-100/85">
          Real estate concept. Interactive 3D, scroll motion, fully responsive.
        </p>
      </div>

      <Frame src="/properties" scale={0.36} className="absolute left-16 top-[300px] rotate-[-2deg]" h={1500} />
      <Frame src="/" scale={0.58} className="absolute left-[470px] top-[190px] z-20" />
      <Frame src="/about" scale={0.4} className="absolute right-[-60px] top-[40px] rotate-[2deg] opacity-90" h={1300} />
      <div className="absolute bottom-[-40px] right-[80px] z-30 h-[560px] w-[280px] overflow-hidden rounded-[40px] border-[6px] border-forest-800 bg-forest-900 shadow-[0_40px_100px_-10px_rgba(0,0,0,.8)]">
        <iframe title="mobile" src="/properties/the-moss-pavilion" scrolling="no" style={{ width: 390, height: 780, transform: 'scale(.687)', transformOrigin: '0 0', border: 0 }} />
      </div>
    </div>
  )
}
