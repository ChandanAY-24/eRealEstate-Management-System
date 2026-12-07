import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { SocialBrandIcon } from '@/components/landing/SocialBrandIcon'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { SITE_CONFIG } from '@/data/siteConfig'

export function AboutAndContactSection() {
  const [selectedCity, setSelectedCity] = useState(SITE_CONFIG.branches[0].city)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const branch =
    SITE_CONFIG.branches.find((b) => b.city === selectedCity) ??
    SITE_CONFIG.branches[0]

  const bbox = `${branch.lng - 0.025},${branch.lat - 0.02},${branch.lng + 0.025},${branch.lat + 0.02}`
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox,
  )}&layer=mapnik&marker=${branch.lat},${branch.lng}`

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section id="contact" className="scroll-mt-24 mx-auto max-w-6xl space-y-10">
      {/* About Summary Banner + Company & Legal */}
      <NeuCard className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3">
          <NeuBadge tone="amber">About {SITE_CONFIG.brandName}</NeuBadge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Connecting agencies, owners &amp; buyers in one transparent OS.
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Operated under <strong>{SITE_CONFIG.companyLegalName}</strong>,{' '}
            {SITE_CONFIG.brandName} replaces fragmented spreadsheets and
            disconnected portals with one RERA-aware, multi-branch workspace
            across Bengaluru, Mumbai, Pune, and Gurugram.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              to="/about"
              className="neu-btn inline-flex min-h-[40px] items-center justify-center rounded-xl px-4 text-xs font-semibold"
            >
              Read Full About Us
            </Link>
            <Link
              to="/contact"
              className="neu-btn inline-flex min-h-[40px] items-center justify-center rounded-xl px-4 text-xs font-semibold text-[var(--accent-primary)]"
            >
              Branch Directory
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 neu-inset rounded-2xl p-4 space-y-3 text-xs">
          <p className="font-display text-sm font-bold">
            Company &amp; Legal Credentials
          </p>
          <div className="space-y-1 text-[var(--text-secondary)]">
            <p className="font-semibold text-[var(--text-primary)]">
              {SITE_CONFIG.companyLegalName}
            </p>
            <p className="font-mono-num">RERA: {SITE_CONFIG.reraRegistrationNo}</p>
            <p className="font-mono-num">GSTIN: {SITE_CONFIG.gstin}</p>
            <p className="font-mono-num">CIN: {SITE_CONFIG.cin}</p>
          </div>
          <div className="flex flex-wrap gap-2 pt-1 border-t border-[var(--border-subtle)]">
            <Link
              to="/terms"
              className="text-[var(--accent-primary)] font-semibold hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            <span>·</span>
            <Link
              to="/privacy"
              className="text-[var(--accent-primary)] font-semibold hover:underline"
            >
              Privacy &amp; DPDP
            </Link>
            <span>·</span>
            <Link
              to="/rera-disclaimer"
              className="text-[var(--accent-primary)] font-semibold hover:underline"
            >
              RERA Disclaimer
            </Link>
          </div>
        </div>
      </NeuCard>

      {/* Contact Form + Interactive Office Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <NeuCard className="lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <NeuBadge tone="teal">Contact &amp; Demo Desk</NeuBadge>
            <h3 className="font-display text-xl font-bold">
              Talk to our PropTech team
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {SITE_CONFIG.officeHours} · {SITE_CONFIG.supportEmail}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <NeuInput
              id="contact-name"
              name="contactName"
              required
              placeholder="Your Full Name"
              value={name}
              onChange={(e) => {
                setSubmitted(false)
                setName(e.target.value)
              }}
            />
            <NeuInput
              id="contact-email"
              name="contactEmail"
              type="email"
              required
              placeholder="Work Email (you@company.in)"
              value={email}
              onChange={(e) => {
                setSubmitted(false)
                setEmail(e.target.value)
              }}
            />
            <textarea
              id="contact-message"
              name="contactMessage"
              rows={3}
              placeholder="Tell us about your brokerage size, branches, or demo needs..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="neu-inset neu-focus w-full rounded-xl px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] bg-transparent"
            />

            {submitted && (
              <div className="neu-inset rounded-xl p-3 flex items-center gap-2 text-xs font-medium text-[var(--status-success)]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Demo inquiry logged! Our {branch.city} desk will reply to your
                  email.
                </span>
              </div>
            )}

            <NeuButton type="submit" variant="primary" className="w-full">
              <Send className="h-4 w-4" />
              Send Demo Inquiry
            </NeuButton>
          </form>

          <div className="pt-2 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--text-secondary)]">
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-[var(--accent-primary)] shrink-0" />
              <span className="font-mono-num">{SITE_CONFIG.supportPhone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)] shrink-0" />
              <span className="truncate">{SITE_CONFIG.supportEmail}</span>
            </div>
            <a
              href="https://wa.me/919845000000"
              target="_blank"
              rel="noreferrer"
              className="neu-btn inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl px-3 font-semibold hover:text-[var(--accent-primary)]"
            >
              <SocialBrandIcon
                id="whatsapp"
                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              />
              WhatsApp Desk
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="neu-btn inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl px-3 font-semibold hover:text-[var(--accent-primary)]"
            >
              <SocialBrandIcon
                id="linkedin"
                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              />
              LinkedIn
            </a>
          </div>
        </NeuCard>

        <NeuCard className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h3 className="font-display text-lg font-bold flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--accent-primary)]" />
                {branch.label} ({branch.city})
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {branch.address} · {branch.phone}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SITE_CONFIG.branches.map((b) => (
                <button
                  key={b.city}
                  type="button"
                  onClick={() => setSelectedCity(b.city)}
                  className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold transition-all cursor-pointer ${
                    selectedCity === b.city
                      ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                      : 'neu-btn text-[var(--text-secondary)]'
                  }`}
                >
                  {b.city}
                </button>
              ))}
            </div>
          </div>

          <div className="neu-inset rounded-2xl overflow-hidden h-64 sm:h-72 w-full">
            <iframe
              title={`${branch.city} Office Map`}
              src={mapUrl}
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        </NeuCard>
      </div>
    </section>
  )
}
