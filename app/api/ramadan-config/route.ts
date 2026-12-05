import { NextResponse } from 'next/server'
import { AdminSheetError } from '@/lib/admin/sheet'
import { getRamadanConfig } from '@/lib/admin/ramadan'
import { noStore } from '@/lib/auth/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const config = await getRamadanConfig()
    return NextResponse.json({ success: true, config }, { headers: noStore })
  } catch (error) {
    const message = error instanceof AdminSheetError ? error.message : 'Failed to load the Ramadan schedule'
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: noStore })
  }
}
