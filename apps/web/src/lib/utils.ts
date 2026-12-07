import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats an INR amount into Indian Lakhs / Crores or exact rupee string.
 */
export function formatINR(amount: number, mode: 'compact' | 'full' = 'compact'): string {
  if (mode === 'compact') {
    if (amount >= 1_00_00_000) {
      return `₹${(amount / 1_00_00_000).toFixed(2)} Cr`
    }
    if (amount >= 1_00_000) {
      return `₹${(amount / 1_00_000).toFixed(2)} L`
    }
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
