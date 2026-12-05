import { NextRequest, NextResponse } from 'next/server'
import { AdminSheetError } from '@/lib/admin/sheet'
import { getRamadanConfig, setRamadanStartDate } from '@/lib/admin/ramadan'
import { getAdminSession, isSameOrigin, noStore, unauthorized } from '@/lib/auth/server'
import { isDateKey } from '@/lib/ramadan-schedule'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!(await getAdminSession())) return unauthorized()

  try {
    const config = await getRamadanConfig()
    return NextResponse.json({ success: true, config }, { headers: noStore })
  } catch (error) {
    const message = error instanceof AdminSheetError ? error.message : 'Failed to load the Ramadan schedule'
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: noStore })
  }
}

export async function POST(request: NextRequest) {
  if (!(await getAdminSession())) return unauthorized()
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 403, headers: noStore })
  }

  let body: { startDate?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400, headers: noStore })
  }

  if (typeof body.startDate !== 'string' || !isDateKey(body.startDate)) {
    return NextResponse.json({ success: false, error: 'Enter a valid first fasting date' }, { status: 400, headers: noStore })
  }

  try {
    const config = await setRamadanStartDate(body.startDate)
    return NextResponse.json({ success: true, config }, { headers: noStore })
  } catch (error) {
    const message = error instanceof AdminSheetError ? error.message : 'Failed to update the Ramadan schedule'
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: noStore })
  }
}
