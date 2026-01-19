import { useQuery } from '@tanstack/react-query'
import { experiencesAPI } from '../api/experiences'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Building2, Search, CheckCircle2 } from 'lucide-react'
import Chatbot from '../components/Chatbot'
import CompanyCard from '../components/CompanyCard'
import { useAuthStore } from '../store/authStore'
import { motion } from 'framer-motion'
import type { Experience } from '../api/experiences'

type CompanySummary = {
  name: string
  experienceCount: number
  selectionRate: number
  avgPackage: number
  isMajor: boolean
}

export default function Dashboard() {
  console.log('Dashboard component rendering...')
  
  const [searchQuery, setSearchQuery] = useState('')
  const [filterRole, setFilterRole] = useState('')
  const { user } = useAuthStore()
  const [showWelcome, setShowWelcome] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  
  console.log('Dashboard state:', { user, searchQuery, filterRole })

  // Show welcome message on first visit after signup
  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem('hasSeenWelcome')
    if (!hasSeenWelcome && user?.full_name) {
      setShowWelcome(true)
      sessionStorage.setItem('hasSeenWelcome', 'true')
      // Hide welcome after 5 seconds
      setTimeout(() => setShowWelcome(false), 5000)
    }
  }, [user])

  const { data: experiences, isLoading, error } = useQuery<Experience[], Error>({
    queryKey: ['experiences', searchQuery, filterRole],
    queryFn: async () => {
      try {
        return await experiencesAPI.getAll(searchQuery || undefined, filterRole || undefined)
      } catch (err) {
        console.error('Failed to load experiences:', err)
        setHasError(true)
        setErrorMessage(err instanceof Error ? err.message : 'Failed to load experiences')
        throw err
      }
    },
    retry: 1,
  })

  // Major tech companies to prioritize
  const majorCompanies = ['Amazon', 'Google', 'Microsoft', 'IBM', 'Oracle', 'Accenture', 'Apple']
  
  // Get unique companies - with error handling
  let allCompanies: CompanySummary[] = []
  try {
    allCompanies = (experiences && Array.isArray(experiences) ? Array.from(
      new Set(experiences.map((exp) => exp.company_name))
    ) : []).map((companyName) => {
    const companyExperiences = (experiences || []).filter((exp) => exp.company_name === companyName && exp.is_published)
    return {
      name: companyName,
      experienceCount: companyExperiences.length,
      selectionRate: companyExperiences.length > 0
        ? (companyExperiences.filter((e) => e.final_result === 'Selected').length / companyExperiences.length) *
          100
        : 0,
      avgPackage: (() => {
        const experiencesWithPackage = companyExperiences.filter((e) => e.package_offered)
        if (experiencesWithPackage.length === 0) return 0
        return (
          experiencesWithPackage.reduce((acc, e) => acc + (e.package_offered || 0), 0) / experiencesWithPackage.length
        )
      })(),
      isMajor: majorCompanies.some(mc => companyName.toLowerCase().includes(mc.toLowerCase())),
    }
    })
  } catch (err) {
    console.error('Error processing companies:', err)
    allCompanies = []
  }

  // Sort: major companies first, then by experience count
  let companies: CompanySummary[] = []
  try {
    companies = allCompanies.sort((a, b) => {
      if (a.isMajor && !b.isMajor) return -1
      if (!a.isMajor && b.isMajor) return 1
      return b.experienceCount - a.experienceCount
    })
  } catch (err) {
    console.error('Error sorting companies:', err)
    companies = allCompanies
  }

  // Show error if there's a critical error
  if (hasError && errorMessage) {
    return (
      <div className="space-y-6">
        <div className="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">
            Error Loading Dashboard
          </h2>
          <p className="text-red-500 dark:text-red-500 mb-4">{errorMessage}</p>
          <button
            onClick={() => {
              setHasError(false)
              setErrorMessage(null)
              window.location.reload()
            }}
            className="btn-primary"
          >
            Reload Page
          </button>
        </div>
      </div>
    )
  }

  console.log('Dashboard render state:', { experiences, isLoading, error, companies: companies.length })
  
  // Safety check
  if (!experiences && !isLoading && !error) {
    console.log('Showing loading state...')
    return (
      <div className="space-y-6">
        <div className="card">
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  console.log('Rendering main dashboard content...')
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      {showWelcome && user?.full_name && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="card bg-gradient-to-r from-primary-500 to-primary-600 text-white"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold">
                Welcome, {user.full_name}! 👋
              </h2>
              <p className="text-primary-100 text-sm mt-1">
                Your account has been created successfully. Start exploring interview experiences!
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {user?.full_name ? `Welcome back, ${user.full_name}!` : 'Company Experiences'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Explore interview experiences shared by students
          </p>
        </div>
        <Link
          to="/experience/new"
          className="btn-primary inline-flex items-center"
        >
          <span className="mr-2">+</span> Share Experience
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="">All Roles</option>
          <option value="SDE">SDE</option>
          <option value="Analyst">Analyst</option>
          <option value="Intern">Intern</option>
          <option value="Manager">Manager</option>
        </select>
      </div>

      {error ? (
        <div className="card text-center py-12 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <p className="text-red-600 dark:text-red-400 font-medium mb-2">
            Failed to load experiences
          </p>
          <p className="text-sm text-red-500 dark:text-red-500">
            {error instanceof Error ? error.message : 'Please check your connection and try again.'}
          </p>
        </div>
      ) : isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      ) : companies.length === 0 ? (
        <div className="card text-center py-12">
          <Building2 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            No companies found. Be the first to share an experience!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company, idx) => (
            <CompanyCard key={company.name} company={company} index={idx} />
          ))}
        </div>
      )}

      <Chatbot />
    </div>
  )
}
