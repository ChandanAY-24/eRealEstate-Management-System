import { ArrowUpRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { NeuBadge, NeuButton } from '@/components/ui/NeuPrimitives'
import { getPropertyDemoImage } from '@/data/landingMedia'
import { formatINR } from '@/lib/utils'
import { usePropertyStore } from '@/stores/usePropertyStore'

interface LuxuryShowcaseCarouselProps {
  onSelectCity: (city: string) => void
  onOpenMarketplace: () => void
}

interface TiltState {
  rx: number
  ry: number
  gx: number
  gy: number
}

const DEFAULT_TILT: TiltState = { rx: 0, ry: 0, gx: 50, gy: 50 }

export function LuxuryShowcaseCarousel({
  onSelectCity,
  onOpenMarketplace,
}: LuxuryShowcaseCarouselProps) {
  const { properties } = usePropertyStore()
  const showcase = properties.filter((p) => p.status === 'Active').slice(0, 3)
  const [tilts, setTilts] = useState<Record<string, TiltState>>({})

  const handlePointerMove = (id: string, e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1)
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1)
    setTilts((prev) => ({
      ...prev,
      [id]: {
        rx: (0.5 - py) * 10,
        ry: (px - 0.5) * 12,
        gx: px * 100,
        gy: py * 100,
      },
    }))
  }

  const resetTilt = (id: string) => {
    setTilts((prev) => ({ ...prev, [id]: DEFAULT_TILT }))
  }

  return (
    <section
      aria-label="Signature 3D Luxury Residences"
      className="mx-auto max-w-6xl space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <NeuBadge tone="amber">
            <Sparkles className="h-3.5 w-3.5" />
            Signature Luxury Collection
          </NeuBadge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Architectural residences curated with live 3D depth.
          </h2>
        </div>
        <NeuButton type="button" onClick={onOpenMarketplace}>
          View All Residences
          <ArrowUpRight className="h-4 w-4" />
        </NeuButton>
      </div>

      <div className="luxury-perspective-stage grid grid-cols-1 md:grid-cols-3 gap-5">
        {showcase.map((prop) => {
          const media = getPropertyDemoImage(prop.city)
          const tilt = tilts[prop.id] ?? DEFAULT_TILT
          return (
            <div
              key={prop.id}
              onMouseMove={(e) => handlePointerMove(prop.id, e)}
              onMouseLeave={() => resetTilt(prop.id)}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
              className="luxury-tilt-card neu-raised group relative overflow-hidden rounded-[22px] p-3.5 space-y-3.5"
            >
              {/* Specular Luxury Sheen Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(212, 175, 55, 0.16), transparent 60%)`,
                }}
              />

              <div className="relative h-52 w-full overflow-hidden rounded-2xl">
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <NeuBadge tone="success">
                    <CheckCircle2 className="h-3 w-3" />
                    RERA Verified
                  </NeuBadge>
                  <span className="rounded-full bg-black/65 px-2.5 py-1 font-mono-num text-[11px] font-semibold text-[var(--luxury-champagne)] backdrop-blur-md">
                    {prop.bhk > 0 ? `${prop.bhk} BHK` : 'Commercial'} ·{' '}
                    {prop.carpetAreaSqFt} sq.ft
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                  <div>
                    <p className="inline-flex items-center gap-1 text-[11px] text-white/80">
                      <MapPin className="h-3 w-3 text-[var(--luxury-gold)]" />
                      {prop.locality}, {prop.city}
                    </p>
                    <h3 className="font-display text-base font-bold leading-snug line-clamp-1">
                      {prop.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="relative flex items-center justify-between gap-2 px-1">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Guide Price
                  </p>
                  <p className="font-mono-num text-base font-extrabold text-[var(--accent-primary)]">
                    {formatINR(prop.priceINR)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCity(prop.city)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--luxury-gold)] hover:text-[var(--accent-primary)] cursor-pointer"
                >
                  Explore {prop.city}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
