import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    // The dense type roles (--text-* in src/styles/tailwind.css) are font sizes. Without this,
    // tailwind-merge reads `text-micro` as a colour and drops it behind a later text colour.
    classGroups: { 'font-size': [{ text: ['label', 'caption', 'micro'] }] },
  },
})

/** Joins class names and lets the last conflicting Tailwind utility win. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
