import { createRamadanDates } from './ramadan-schedule'
import type { DailyPrayerTimes, PrayerName, PrayerTimeValue, TimetableDay } from './timetable'

const API_BASE = 'https://api.aladhan.com/v1'
const TIMEZONE = 'Asia/Kolkata'
const LOCATION = { latitude: '13.07', longitude: '77.80' }
const DATE_PATTERN = /^(\d{2})-(\d{2})-(\d{4})$/
const TIME_PATTERN = /^(\d{1,2}):(\d{2})/

export class PrayerTimesApiError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function queryString(): string {
  return new URLSearchParams({
    latitude: LOCATION.latitude,
    longitude: LOCATION.longitude,
    method: '1',
    school: '1',
    timezonestring: TIMEZONE,
  }).toString()
}

async function requestAladhan(url: string): Promise<unknown> {
  let response: Response
  try {
    response = await fetch(url, {
      next: { revalidate: 60 * 60 * 24 },
      signal: AbortSignal.timeout(10_000),
    })
  } catch {
    throw new PrayerTimesApiError('Prayer times provider is unavailable')
  }

  if (!response.ok) {
    throw new PrayerTimesApiError(`Prayer times provider returned HTTP ${response.status}`)
  }

  let payload: unknown
  try {
    payload = await response.json()
  } catch {
    throw new PrayerTimesApiError('Prayer times provider returned invalid data')
  }

  if (!isRecord(payload) || payload.code !== 200 || !('data' in payload)) {
    throw new PrayerTimesApiError('Prayer times provider returned an unsuccessful response')
  }

  return payload.data
}

function readTime(value: unknown): PrayerTimeValue {
  if (typeof value !== 'string') {
    throw new PrayerTimesApiError('Prayer times provider omitted a required time')
  }

  const match = TIME_PATTERN.exec(value.trim())
  if (!match) {
    throw new PrayerTimesApiError('Prayer times provider returned an invalid time')
  }

  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (hours > 23 || minutes > 59) {
    throw new PrayerTimesApiError('Prayer times provider returned an invalid time')
  }

  return [hours, minutes]
}

function readPrayerTimes(value: unknown): Record<PrayerName, PrayerTimeValue> {
  if (!isRecord(value)) {
    throw new PrayerTimesApiError('Prayer times provider omitted the timings')
  }

  return {
    fajr: readTime(value.Fajr),
    sunrise: readTime(value.Sunrise),
    dhuhr: readTime(value.Dhuhr),
    asr: readTime(value.Asr),
    maghrib: readTime(value.Maghrib),
    isha: readTime(value.Isha),
  }
}

function currentDateKey(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  return `${values.year}-${values.month}-${values.day}`
}

function apiDate(dateKey: string): string {
  const [year, month, day] = dateKey.split('-')
  return `${day}-${month}-${year}`
}

function dateKeyFromApi(value: unknown): string {
  if (typeof value !== 'string') {
    throw new PrayerTimesApiError('Prayer times provider returned a calendar date without a value')
  }

  const match = DATE_PATTERN.exec(value)
  if (!match) {
    throw new PrayerTimesApiError('Prayer times provider returned an invalid calendar date')
  }

  const [, day, month, year] = match
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
  if (
    date.getUTCFullYear() !== Number(year) ||
    date.getUTCMonth() !== Number(month) - 1 ||
    date.getUTCDate() !== Number(day)
  ) {
    throw new PrayerTimesApiError('Prayer times provider returned an invalid calendar date')
  }

  return `${year}-${month}-${day}`
}

function shiftMinutes([hours, minutes]: PrayerTimeValue, amount: number): PrayerTimeValue {
  const total = (hours * 60 + minutes + amount + 24 * 60) % (24 * 60)
  return [Math.floor(total / 60), total % 60]
}

export async function fetchDailyPrayerTimes(): Promise<DailyPrayerTimes> {
  const date = currentDateKey()
  const data = await requestAladhan(`${API_BASE}/timings/${apiDate(date)}?${queryString()}`)
  if (!isRecord(data)) {
    throw new PrayerTimesApiError('Prayer times provider returned invalid daily data')
  }

  return { date, times: readPrayerTimes(data.timings) }
}

async function fetchCalendarMonth(year: number, month: number): Promise<unknown[]> {
  const data = await requestAladhan(`${API_BASE}/calendar/${year}/${month}?${queryString()}`)
  if (!Array.isArray(data)) {
    throw new PrayerTimesApiError('Prayer times provider returned an invalid monthly calendar')
  }
  return data
}

export async function fetchRamadanTimetable(startDate: string): Promise<TimetableDay[]> {
  const dates = createRamadanDates(startDate)
  const monthsToFetch = [...new Set(dates.map((date) => {
    const [year, month] = date.split('-').map(Number)
    return `${year}-${month}`
  }))]
  const months = await Promise.all(monthsToFetch.map((monthKey) => {
    const [year, month] = monthKey.split('-').map(Number)
    return fetchCalendarMonth(year, month)
  }))
  const wantedDates = new Set(dates)
  const timesByDate = new Map<string, Record<PrayerName, PrayerTimeValue>>()

  for (const day of months.flat()) {
    if (!isRecord(day) || !isRecord(day.date) || !isRecord(day.date.gregorian)) {
      throw new PrayerTimesApiError('Prayer times provider returned an invalid calendar entry')
    }

    const date = dateKeyFromApi(day.date.gregorian.date)
    if (wantedDates.has(date)) {
      timesByDate.set(date, readPrayerTimes(day.timings))
    }
  }

  if (timesByDate.size !== dates.length) {
    throw new PrayerTimesApiError('Prayer times provider returned an incomplete Ramadan calendar')
  }

  return dates.map((date) => {
    const times = timesByDate.get(date)
    if (!times) {
      throw new PrayerTimesApiError('Prayer times provider returned an incomplete Ramadan calendar')
    }

    return {
      date,
      sehri: shiftMinutes(times.fajr, -5),
      azan: times.fajr,
      iftar: times.maghrib,
    }
  })
}
