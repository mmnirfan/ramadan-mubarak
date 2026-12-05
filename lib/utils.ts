import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind CSS classes with clsx
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Convert a local date to yyyy-MM-dd without shifting to UTC
 * (toISOString() would move IST midnight to the previous day)
 */
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

/**
 * Parse a yyyy-MM-dd key to a local date
 */
export function fromDateKey(dateKey: string): Date | null {
  const [year, month, day] = dateKey.split('-').map(Number)
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

/**
 * Get days in a month
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

/**
 * Get first day of month (0 = Sunday, 6 = Saturday)
 */
export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay()
}

/**
 * Occupation options shown as grouped dropdown (labels live in the translations)
 */
export const OCCUPATION_GROUPS = {
  education: ['collegeStudent', 'schoolStudent', 'madrasaStudent'],
  working: ['privateEmployee', 'governmentEmployee', 'factoryWorker', 'healthcareWorker', 'driver', 'dailyWage'],
  business: ['businessOwner', 'shopkeeper', 'selfEmployed'],
  other: ['jobSeeker', 'other'],
} as const

export type OccupationGroup = keyof typeof OCCUPATION_GROUPS
export type Occupation = (typeof OCCUPATION_GROUPS)[OccupationGroup][number]

/**
 * Organisers' contact details (placeholders - replace before going live)
 */
export const CONTACT_EMAIL = 'hopmominirfan@gmail.com'
export const CONTACT_PHONE = '+91 973 996 9265'
