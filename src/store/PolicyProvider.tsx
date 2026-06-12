import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { fetchPolicies } from '../api/policies'
import type { Policy } from '../types/policy'
import { getActivePoliciesSorted } from '../utils/policy'
import {
  POLICIES_PER_PAGE,
  PolicyContext,
  type PolicyStore,
} from './policyContext'

interface PolicyProviderProps {
  children: ReactNode
}

export function PolicyProvider({ children }: PolicyProviderProps) {
  const [policies, setPolicies] = useState<Policy[]>([])
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const totalPages = Math.max(1, Math.ceil(policies.length / POLICIES_PER_PAGE))
  const currentPage = Math.min(page, totalPages)

  const visiblePolicies = useMemo(() => {
    const start = (currentPage - 1) * POLICIES_PER_PAGE
    return policies.slice(start, start + POLICIES_PER_PAGE)
  }, [currentPage, policies])

  const setCurrentPage = useCallback((nextPage: number) => {
    setPage(nextPage)
  }, [])

  const loadPolicies = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const data = await fetchPolicies()
      setPolicies(getActivePoliciesSorted(data))
      setPage(1)
    } catch {
      setError('Unable to load policies. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    void (async () => {
      try {
        const data = await fetchPolicies()
        if (cancelled) return

        setPolicies(getActivePoliciesSorted(data))
        setPage(1)
        setError(null)
      } catch {
        if (cancelled) return
        setError('Unable to load policies. Please try again later.')
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const store = useMemo<PolicyStore>(
    () => ({
      policies,
      visiblePolicies,
      currentPage,
      totalPages,
      isLoading,
      error,
      setCurrentPage,
      loadPolicies,
    }),
    [
      policies,
      visiblePolicies,
      currentPage,
      totalPages,
      isLoading,
      error,
      setCurrentPage,
      loadPolicies,
    ],
  )

  return <PolicyContext.Provider value={store}>{children}</PolicyContext.Provider>
}
