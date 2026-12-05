export const PRAYER_NAMES = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const

export type PrayerName = (typeof PRAYER_NAMES)[number]
export type PrayerTimeValue = readonly [number, number]

export interface DailyPrayerTimes {
  date: string
  times: Record<PrayerName, PrayerTimeValue>
}

export interface TimetableDay {
  date: string
  sehri: PrayerTimeValue
  azan: PrayerTimeValue
  iftar: PrayerTimeValue
}
