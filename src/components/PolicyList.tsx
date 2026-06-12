import { usePolicyStore } from '../store/policyContext'
import { Pagination } from './Pagination'
import { PolicyCard } from './PolicyCard'

export function PolicyList() {
  const { visiblePolicies, isLoading, error, policies } = usePolicyStore()

  if (isLoading) {
    return (
      <p className="py-16 text-center text-primary" role="status" aria-live="polite">
        Loading policies…
      </p>
    )
  }

  if (error) {
    return (
      <p className="py-16 text-center text-red-700" role="alert">
        {error}
      </p>
    )
  }

  if (policies.length === 0) {
    return (
      <p className="py-16 text-center text-primary" role="status">
        No active policies found.
      </p>
    )
  }

  return (
    <section aria-label="Active policies">
      <ul className="flex flex-col gap-5">
        {visiblePolicies.map((policy) => (
          <li key={policy.policyNumber}>
            <PolicyCard policyNumber={policy.policyNumber} />
          </li>
        ))}
      </ul>

      <Pagination />
    </section>
  )
}
