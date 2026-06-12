import type { Policy } from '../types/policy'

export function formatPolicyDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-AU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatExcess(excess: number): string {
  return `$${excess}`
}

export function getDestinationName(policy: Policy): string {
  return policy.destinations[0]?.name ?? '—'
}

export function getPlanLabel(policy: Policy): string {
  if (policy.type === 'Annual') {
    return 'Annual Multi-trip'
  }

  if (policy.planName === 'Comprehensive') {
    return 'International comprehensive'
  }

  return `${policy.planName} comprehensive`
}

export function isAnnualPolicy(policy: Policy): boolean {
  return policy.type === 'Annual'
}

export function filterActivePolicies(policies: Policy[]): Policy[] {
  return policies.filter((policy) => policy.status === 'Active')
}

export function sortPoliciesByStartDate(policies: Policy[]): Policy[] {
  return [...policies].sort(
    (a, b) =>
      new Date(a.policyStart).getTime() - new Date(b.policyStart).getTime(),
  )
}

export function getActivePoliciesSorted(policies: Policy[]): Policy[] {
  return sortPoliciesByStartDate(filterActivePolicies(policies))
}
