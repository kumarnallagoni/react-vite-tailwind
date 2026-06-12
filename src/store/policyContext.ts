import { createContext, useContext } from 'react'
import type { Policy } from '../types/policy'

export const POLICIES_PER_PAGE = 3

export interface PolicyStore {
  policies: Policy[]
  visiblePolicies: Policy[]
  currentPage: number
  totalPages: number
  isLoading: boolean
  error: string | null
  setCurrentPage: (page: number) => void
  loadPolicies: () => Promise<void>
}

export const PolicyContext = createContext<PolicyStore | null>(null)

export function usePolicyStore(): PolicyStore {
  const store = useContext(PolicyContext)

  if (!store) {
    throw new Error('usePolicyStore must be used within a PolicyProvider')
  }

  return store
}
