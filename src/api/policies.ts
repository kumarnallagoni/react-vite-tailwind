import records from '../records.json'
import type { Policy } from '../types/policy'

const MOCK_DELAY_MS = 300

export async function fetchPolicies(): Promise<Policy[]> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS))
  return records as Policy[]
}
