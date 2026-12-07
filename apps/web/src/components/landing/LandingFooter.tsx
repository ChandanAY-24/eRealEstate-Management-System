import { KeyRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SocialBrandIcon } from '@/components/landing/SocialBrandIcon'
import { NeuBadge } from '@/components/ui/NeuPrimitives'
import { RealEstateLogo } from '@/components/ui/RealEstateLogo'
import { SITE_CONFIG } from '@/data/siteConfig'

interface LandingFooterProps {
  onOpenAuth: (tab: 'signin' | 'signup') => void
}

export function LandingFooter({ onOpenAuth }: LandingFooterProps) {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 sm:px-8 py-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand & Demo Business Credentials */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="neu-sm inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                <RealEstateLogo className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-bold">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {SITE_CONFIG.productTagline}
                </p>
              </div>
            </div>

            <div className="neu-inset rounded-xl p-3 space-y-1 text-[11px] text-[var(--text-secondary)]">
              <p className="font-semibold text-[var(--text-primary)]">
                {SITE_CONFIG.companyLegalName}
              </p>
              <p className="font-mono-num">RERA: {SITE_CONFIG.reraRegistrationNo}</p>
              <p className="font-mono-num">GSTIN: {SITE_CONFIG.gstin}</p>
              <p className="font-mono-num">CIN: {SITE_CONFIG.cin}</p>
            </div>
          </div>

          {/* Demo Login Credentials */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-[var(--accent-primary)]" />
              <h3 className="font-display text-sm font-bold">
                Demo Phase Credentials
              </h3>
              <NeuBadge tone="amber">Editable in siteConfig</NeuBadge>
            </div>
            <div className="space-y-2">
              {SITE_CONFIG.demoCredentials.map((cred) => (
                <button
                  key={cred.role}
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="neu-inset w-full rounded-xl px-3 py-2 text-left text-[11px] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <div className="flex items-center justify-between font-semibold">
                    <span>{cred.role}</span>
                    <span className="font-mono-num text-[var(--accent-primary)]">
                      {cred.passwordHint}
                    </span>
                  </div>
                  <p className="font-mono-num text-[var(--text-muted)] truncate">
                    {cred.email}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Company, Legal & Social Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs">
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold">Company &amp; Legal</h3>
              <ul className="space-y-2 text-[var(--text-secondary)]">
                <li>
                  <Link to="/about" className="hover:text-[var(--text-primary)]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[var(--text-primary)]">
                    Contact &amp; Maps
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-[var(--text-primary)]">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-[var(--text-primary)]">
                    Privacy &amp; DPDP Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/rera-disclaimer"
                    className="hover:text-[var(--text-primary)]"
                  >
                    RERA Disclaimer
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold">Social Links</h3>
              <ul className="flex flex-wrap items-center gap-2.5">
                {SITE_CONFIG.socialLinks.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      title={`${s.name} (${s.handle})`}
                      className="neu-btn inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--accent-primary)] hover:opacity-90 transition-all"
                    >
                      <SocialBrandIcon id={s.id} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>{SITE_CONFIG.copyright}</p>
          <p>India-first PropTech · RERA 2016 · DPDP Act 2023</p>
        </div>
      </div>
    </footer>
  )
}
