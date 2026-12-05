import { NextResponse } from 'next/server'
import { AdminSheetError } from '@/lib/admin/sheet'
import { getRamadanConfig } from '@/lib/admin/ramadan'
import { fetchRamadanTimetable, PrayerTimesApiError } from '@/lib/prayer-times-api'
import { noStore } from '@/lib/auth/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const config = await getRamadanConfig()
    const data = await fetchRamadanTimetable(config.startDate)
    return NextResponse.json({ success: true, config, data }, { headers: noStore })
  } catch (error) {
    const message = error instanceof PrayerTimesApiError || error instanceof AdminSheetError
      ? error.message
      : 'Failed to load the Ramadan timetable'
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: noStore })
  }
}
