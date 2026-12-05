import { createRamadanConfig, isDateKey, type RamadanConfig } from '@/lib/ramadan-schedule'
import { AdminSheetError, callAdminScript } from './sheet'
import type { AdminRamadanConfigResponse } from './types'

function readConfig(response: AdminRamadanConfigResponse): RamadanConfig {
  const config = response.config
  if (!response.success || !config || !isDateKey(config.startDate)) {
    throw new AdminSheetError(response.error || 'Invalid Ramadan schedule from Google Apps Script')
  }

  const expected = createRamadanConfig(config.startDate)
  if (config.endDate !== expected.endDate) {
    throw new AdminSheetError('Google Apps Script returned an inconsistent Ramadan date range')
  }
  return expected
}

export async function getRamadanConfig(): Promise<RamadanConfig> {
  const response = await callAdminScript<AdminRamadanConfigResponse>('admin.ramadan.get')
  return readConfig(response)
}

export async function setRamadanStartDate(startDate: string): Promise<RamadanConfig> {
  const response = await callAdminScript<AdminRamadanConfigResponse>('admin.ramadan.set', { startDate })
  return readConfig(response)
}
