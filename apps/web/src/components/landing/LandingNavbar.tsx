import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NeuButton } from '@/components/ui/NeuPrimitives'
import { RealEstateLogo } from '@/components/ui/RealEstateLogo'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useAppStore } from '@/stores/useAppStore'

interface LandingNavbarProps {
  onOpenAuth: (tab: 'signin' | 'signup') => void
  onLaunchMarketplace: () => void
}

export function LandingNavbar({
  onOpenAuth,
  onLaunchMarketplace,
}: LandingNavbarProps) {
  const { theme, toggleTheme } = useAppStore()

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="neu-sm inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--accent-primary)]">
            <RealEstateLogo className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm sm:text-base font-bold tracking-tight">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {SITE_CONFIG.productTagline}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Landing Navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-[var(--text-secondary)]"
        >
          <a
            href="/#capabilities"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Capabilities
          </a>
          <a
            href="/#why-choose-us"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Why Us
          </a>
          <a
            href="/#reviews"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Reviews
          </a>
          <a
            href="/#pricing"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Pricing
          </a>
          <Link
            to="/about"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={onLaunchMarketplace}
            className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            Marketplace
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            className="neu-btn inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">
              {theme === 'light' ? 'Dark' : 'Light'}
            </span>
          </button>

          <NeuButton
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="hidden sm:inline-flex"
          >
            Log in
          </NeuButton>

          <NeuButton
            type="button"
            variant="primary"
            onClick={() => onOpenAuth('signup')}
          >
            Get Started
          </NeuButton>
        </div>
      </div>
    </header>
  )
}
