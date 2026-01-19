import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

interface PortalRouteProps {
  children: React.ReactNode
}

/**
 * Allows entering the unified portal if either:
 * - user is authenticated (normal user flow), OR
 * - admin is logged in (admin flow, doesn't require user token)
 */
export default function PortalRoute({ children }: PortalRouteProps) {
  const { isAuthenticated, isAdmin } = useAuthStore()

  if (!isAuthenticated && !isAdmin) {
    return <Navigate to="/auth" replace />
  }

  return <>{children}</>
}

