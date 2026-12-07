import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface NeuCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'raised' | 'sm' | 'inset'
}

export function NeuCard({
  variant = 'raised',
  className,
  children,
  ...props
}: NeuCardProps) {
  const shadowClass =
    variant === 'raised'
      ? 'neu-raised'
      : variant === 'sm'
        ? 'neu-sm'
        : 'neu-inset'

  return (
    <div
      className={cn('rounded-2xl p-4 sm:p-5', shadowClass, className)}
      {...props}
    >
      {children}
    </div>
  )
}

interface NeuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'amber' | 'ghost'
  active?: boolean
}

export function NeuButton({
  variant = 'default',
  active = false,
  className,
  children,
  ...props
}: NeuButtonProps) {
  const variantStyles =
    variant === 'primary'
      ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)] hover:bg-[var(--accent-primary-hover)]'
      : variant === 'amber'
        ? 'bg-[var(--accent-amber)] text-white shadow-[var(--neu-shadow-sm)]'
        : variant === 'ghost'
          ? 'bg-transparent hover:bg-black/5 dark:hover:bg-white/5'
          : 'neu-btn text-[var(--text-primary)]'

  return (
    <button
      data-active={active ? 'true' : undefined}
      className={cn(
        'inline-flex min-h-[44px] sm:min-h-[38px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-50 neu-focus cursor-pointer',
        variantStyles,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function NeuInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]',
        className,
      )}
      {...props}
    />
  )
}

interface NeuBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'teal' | 'amber' | 'success' | 'danger'
}

export function NeuBadge({
  tone = 'neutral',
  className,
  children,
  ...props
}: NeuBadgeProps) {
  const toneClass =
    tone === 'teal'
      ? 'text-[var(--accent-primary)]'
      : tone === 'amber'
        ? 'text-[var(--accent-amber)]'
        : tone === 'success'
          ? 'text-[var(--status-success)]'
          : tone === 'danger'
            ? 'text-[var(--status-danger)]'
            : 'text-[var(--text-secondary)]'

  return (
    <span
      className={cn(
        'neu-inset inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
        toneClass,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
