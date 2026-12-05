import { NextResponse } from 'next/server'
import { fetchDailyPrayerTimes, PrayerTimesApiError } from '@/lib/prayer-times-api'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const data = await fetchDailyPrayerTimes()
    return NextResponse.json({ success: true, data }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    const message = error instanceof PrayerTimesApiError ? error.message : 'Failed to load prayer times'
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: { 'Cache-Control': 'no-store' } })
  }
}
