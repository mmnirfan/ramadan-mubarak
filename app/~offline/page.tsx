import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { OfflineContent } from '@/components/OfflineContent'
import { RamadanScheduleProvider } from '@/components/RamadanScheduleProvider'

export const metadata: Metadata = {
  title: 'Offline',
  robots: { index: false, follow: false },
}

export default function OfflinePage() {
  return (
    <RamadanScheduleProvider>
      <PageShell>
        <OfflineContent />
      </PageShell>
    </RamadanScheduleProvider>
  )
}
