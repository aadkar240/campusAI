import { Link } from 'react-router-dom'
import { Building2, DollarSign, TrendingUp, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

interface CompanyCardProps {
  company: {
    name: string
    experienceCount: number
    selectionRate: number
    avgPackage: number
    isMajor?: boolean
  }
  index: number
}

export default function CompanyCard({ company, index }: CompanyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link
        to={`/company/${encodeURIComponent(company.name)}`}
        className={`card hover:shadow-xl transition-all duration-200 hover:scale-105 block ${
          company.isMajor ? 'border-2 border-primary-300 dark:border-primary-700 bg-gradient-to-br from-primary-50/50 to-transparent dark:from-primary-900/10' : ''
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              company.isMajor 
                ? 'bg-gradient-to-br from-primary-500 to-primary-600' 
                : 'bg-primary-100 dark:bg-primary-900'
            }`}>
              {company.isMajor ? (
                <Sparkles className="w-6 h-6 text-white" />
              ) : (
                <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {company.name}
                </h3>
                {company.isMajor && (
                  <span className="px-2 py-0.5 bg-primary-600 text-white text-xs font-semibold rounded">
                    Popular
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {company.experienceCount} experience{company.experienceCount !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">Selection Rate</span>
            </div>
            <span className="font-semibold text-gray-900 dark:text-white">
              {company.selectionRate.toFixed(1)}%
            </span>
          </div>

          {company.avgPackage > 0 && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <DollarSign className="w-4 h-4" />
                <span className="text-sm">Avg Package</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">
                ₹{(company.avgPackage / 100000).toFixed(1)}L
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <span className="text-primary-600 dark:text-primary-400 text-sm font-medium">
            View Experiences →
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
