export const DEFAULT_RAMADAN_START_DATE = '2027-02-09'
export const RAMADAN_DAYS = 30

export interface RamadanConfig {
  startDate: string
  endDate: string
}

export function isDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  if (!isDateKey(dateKey)) throw new Error('Invalid date key')
  const date = new Date(`${dateKey}T00:00:00.000Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export function createRamadanConfig(startDate: string): RamadanConfig {
  if (!isDateKey(startDate)) throw new Error('Invalid Ramadan start date')
  return {
    startDate,
    endDate: addDaysToDateKey(startDate, RAMADAN_DAYS - 1),
  }
}

export function isWithinRamadan(dateKey: string, config: RamadanConfig): boolean {
  return isDateKey(dateKey) && dateKey >= config.startDate && dateKey <= config.endDate
}

export function isCurrentOrDefaultRamadanDate(dateKey: string, config: RamadanConfig): boolean {
  return isWithinRamadan(dateKey, config) ||
    isWithinRamadan(dateKey, createRamadanConfig(DEFAULT_RAMADAN_START_DATE))
}

export function createCancellationDateRange(config: RamadanConfig): RamadanConfig {
  const defaultConfig = createRamadanConfig(DEFAULT_RAMADAN_START_DATE)
  return {
    startDate: config.startDate < defaultConfig.startDate ? config.startDate : defaultConfig.startDate,
    endDate: config.endDate > defaultConfig.endDate ? config.endDate : defaultConfig.endDate,
  }
}

export function createRamadanDates(startDate: string): string[] {
  return Array.from({ length: RAMADAN_DAYS }, (_, index) => addDaysToDateKey(startDate, index))
}
