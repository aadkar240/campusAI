import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Shield, LayoutDashboard, Lock, ArrowRight } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import Dashboard from './Dashboard'
import AdminPanel from './AdminPanel'

type PortalTab = 'user' | 'admin'

function SegmentedTab({
  active,
  onChange,
  canSeeAdmin,
}: {
  active: PortalTab
  onChange: (tab: PortalTab) => void
  canSeeAdmin: boolean
}) {
  return (
    <div className="inline-flex rounded-xl bg-white/70 dark:bg-gray-800/70 border border-white/40 dark:border-gray-700/60 backdrop-blur px-1 py-1 shadow-sm">
      <button
        type="button"
        onClick={() => onChange('user')}
        className={[
          'px-4 py-2 rounded-lg text-sm font-semibold transition',
          active === 'user'
            ? 'bg-primary-600 text-white shadow'
            : 'text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800',
        ].join(' ')}
      >
        <span className="inline-flex items-center gap-2">
          <LayoutDashboard className="w-4 h-4" />
          User
        </span>
      </button>

      <button
        type="button"
        onClick={() => onChange('admin')}
        disabled={!canSeeAdmin}
        className={[
          'px-4 py-2 rounded-lg text-sm font-semibold transition',
          active === 'admin'
            ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow'
            : 'text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800',
          !canSeeAdmin ? 'opacity-50 cursor-not-allowed hover:bg-transparent dark:hover:bg-transparent' : '',
        ].join(' ')}
        title={canSeeAdmin ? 'Admin tools' : 'Login as admin to unlock'}
      >
        <span className="inline-flex items-center gap-2">
          <Shield className="w-4 h-4" />
          Admin
          {!canSeeAdmin && <Lock className="w-3.5 h-3.5" />}
        </span>
      </button>
    </div>
  )
}

export default function PortalPage() {
  const { user, isAdmin, isAuthenticated } = useAuthStore()
  const [searchParams, setSearchParams] = useSearchParams()

  const initialTab = (searchParams.get('tab') as PortalTab | null) ?? 'user'
  const activeTab = (initialTab === 'admin' || initialTab === 'user') ? initialTab : 'user'

  const canSeeAdmin = isAdmin
  const effectiveTab: PortalTab = useMemo(() => {
    if (activeTab === 'admin' && !canSeeAdmin) return 'user'
    return activeTab
  }, [activeTab, canSeeAdmin])

  const setTab = (tab: PortalTab) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('tab', tab)
      return next
    })
  }

  return (
    <div className="space-y-6">
      {/* Header / Hero */}
      <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-primary-600 via-primary-500 to-indigo-600">
        <div className="px-6 py-8 sm:px-8 sm:py-10 text-white">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-white/80 text-sm font-semibold tracking-wide">CampusHire AI</p>
              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mt-1">
                {effectiveTab === 'admin' ? 'Admin Portal' : 'Your Portal'}
              </h1>
              <p className="text-white/90 mt-2 max-w-2xl">
                {effectiveTab === 'admin'
                  ? 'Review user profiles and experiences in one place.'
                  : 'Explore interview experiences and share your own.'}
              </p>
              <div className="mt-4 text-sm text-white/85">
                {isAuthenticated ? (
                  <span>
                    Signed in as <span className="font-semibold">{user?.full_name || user?.email}</span>
                  </span>
                ) : (
                  <span>Admin session active</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <SegmentedTab active={effectiveTab} onChange={setTab} canSeeAdmin={canSeeAdmin} />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      {effectiveTab === 'user' ? (
        <div className="space-y-6">
          {!isAuthenticated && (
            <div className="card border border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-yellow-900 dark:text-yellow-100 font-semibold">User dashboard is locked</p>
                  <p className="text-yellow-800 dark:text-yellow-200 text-sm mt-1">
                    You’re currently in an admin-only session. Login as a user to access the dashboard features.
                  </p>
                </div>
                <Link className="btn-primary inline-flex items-center" to="/auth">
                  Login
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          )}
          {isAuthenticated ? <Dashboard /> : null}
        </div>
      ) : (
        <div className="space-y-6">
          {!canSeeAdmin ? (
            <div className="card border border-gray-200 dark:border-gray-700">
              <p className="text-gray-900 dark:text-white font-semibold">Admin tools are locked</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Login as admin to access approvals and moderation.
              </p>
              <div className="mt-4">
                <Link className="btn-secondary inline-flex items-center" to="/admin/login">
                  Go to Admin Login
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          ) : (
            <AdminPanel embedded />
          )}
        </div>
      )}
    </div>
  )
}

