import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { experiencesAPI, Experience } from '../api/experiences'
import { companiesAPI } from '../api/companies'
import { ArrowLeft, Building2, Users, DollarSign, Calendar, BookOpen, Lightbulb, Target, Code, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import Layout from '../components/Layout'
import AutoTypingText from '../components/AutoTypingText'

export default function CompanyDetailPage() {
  const { companyName } = useParams<{ companyName: string }>()
  const navigate = useNavigate()
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null)

  const decodedCompanyName = companyName ? decodeURIComponent(companyName) : ''

  const { data: experiences, isLoading } = useQuery({
    queryKey: ['experiences', 'company', decodedCompanyName],
    queryFn: () => experiencesAPI.getAll(decodedCompanyName, undefined),
  })

  const { data: suggestions, isLoading: suggestionsLoading } = useQuery({
    queryKey: ['company-suggestions', decodedCompanyName],
    queryFn: () => companiesAPI.getSuggestions(decodedCompanyName),
    enabled: !!decodedCompanyName,
  })

  // Filter experiences for this company and published only
  const companyExperiences = experiences?.filter(
    (exp) => exp.company_name === decodedCompanyName && exp.is_published
  ) || []

  // Calculate statistics
  const stats = {
    total: companyExperiences.length,
    selected: companyExperiences.filter((e) => e.final_result === 'Selected').length,
    rejected: companyExperiences.filter((e) => e.final_result === 'Rejected').length,
    avgPackage: companyExperiences
      .filter((e) => e.package_offered)
      .reduce((acc, e) => acc + (e.package_offered || 0), 0) /
      (companyExperiences.filter((e) => e.package_offered).length || 1),
    selectionRate: companyExperiences.length > 0
      ? (companyExperiences.filter((e) => e.final_result === 'Selected').length /
          companyExperiences.length) *
        100
      : 0,
  }

  if (isLoading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {decodedCompanyName}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Interview Experiences & Insights
              </p>
            </div>
          </div>
        </div>

        {/* AI Suggestions Section */}
        {suggestions && !suggestionsLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 border-2 border-primary-200 dark:border-primary-800"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  AI-Powered Preparation Guide
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Personalized suggestions based on {suggestions.total_experiences} interview experiences
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Interview Questions */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-5 h-5 text-primary-600" />
                  <h3 className="font-bold text-gray-900 dark:text-white">Common Interview Questions</h3>
                </div>
                <div className="space-y-2">
                  {suggestions.interview_questions.slice(0, 5).map((question, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <AutoTypingText
                        text={question}
                        speed={20}
                        className="text-sm text-gray-700 dark:text-gray-300"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills to Build */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-5 h-5 text-primary-600" />
                  <h3 className="font-bold text-gray-900 dark:text-white">Skills to Build</h3>
                </div>
                <div className="space-y-2">
                  {suggestions.skills_to_build.map((skill, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <AutoTypingText
                        text={skill}
                        speed={25}
                        className="text-sm text-gray-700 dark:text-gray-300 font-medium"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Preparation Tips */}
              <div className="space-y-3 md:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <Code className="w-5 h-5 text-primary-600" />
                  <h3 className="font-bold text-gray-900 dark:text-white">Preparation Strategy</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {suggestions.preparation_tips.slice(0, 6).map((tip, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <AutoTypingText
                        text={`• ${tip}`}
                        speed={15}
                        className="text-sm text-gray-700 dark:text-gray-300"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Experiences</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
              <BookOpen className="w-8 h-8 text-primary-600 dark:text-primary-400" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Selection Rate</p>
                <p className="text-2xl font-bold text-green-600">{stats.selectionRate.toFixed(1)}%</p>
              </div>
              <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Selected</p>
                <p className="text-2xl font-bold text-green-600">{stats.selected}</p>
              </div>
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              </div>
            </div>
          </div>

          {stats.avgPackage > 0 && (
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg Package</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ₹{(stats.avgPackage / 100000).toFixed(1)}L
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
          )}
        </div>

        {/* Experiences List */}
        {companyExperiences.length === 0 ? (
          <div className="card text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              No experiences shared yet for {decodedCompanyName}
            </p>
            <button
              onClick={() => navigate('/experience/new')}
              className="mt-4 btn-primary"
            >
              Share Your Experience
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Experiences List */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Interview Experiences ({companyExperiences.length})
              </h2>
              {companyExperiences.map((experience, idx) => (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div
                    className="card hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setSelectedExperience(experience)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {experience.role}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded text-xs font-semibold ${
                              experience.final_result === 'Selected'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            }`}
                          >
                            {experience.final_result}
                          </span>
                        </div>
                        {experience.package_offered && (
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Package: ₹{(experience.package_offered / 100000).toFixed(1)}L
                          </p>
                        )}
                        {experience.user_name && !experience.is_anonymous && (
                          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                            By {experience.user_name}
                          </p>
                        )}
                      </div>
                      <Calendar className="w-5 h-5 text-gray-400" />
                    </div>
                    {experience.preparation_strategy && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {experience.preparation_strategy}
                      </p>
                    )}
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <span className="text-primary-600 dark:text-primary-400 text-sm font-medium">
                        View Details →
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Experience Detail Sidebar */}
            <div className="lg:col-span-1">
              {selectedExperience ? (
                <div className="card sticky top-6">
                  <h3 className="text-xl font-bold mb-4">Experience Details</h3>
                  <div className="space-y-4">
                    <div>
                      <strong className="text-gray-700 dark:text-gray-300">Role:</strong>
                      <p className="text-gray-900 dark:text-white">{selectedExperience.role}</p>
                    </div>

                    <div>
                      <strong className="text-gray-700 dark:text-gray-300">Result:</strong>
                      <span
                        className={`ml-2 px-2 py-1 rounded text-sm font-semibold ${
                          selectedExperience.final_result === 'Selected'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        }`}
                      >
                        {selectedExperience.final_result}
                      </span>
                    </div>

                    {selectedExperience.package_offered && (
                      <div>
                        <strong className="text-gray-700 dark:text-gray-300">Package:</strong>
                        <p className="text-gray-900 dark:text-white">
                          ₹{(selectedExperience.package_offered / 100000).toFixed(1)}L
                        </p>
                      </div>
                    )}

                    {selectedExperience.interview_rounds && selectedExperience.interview_rounds.length > 0 && (
                      <div>
                        <strong className="text-gray-700 dark:text-gray-300">Interview Rounds:</strong>
                        <ul className="mt-2 space-y-1">
                          {selectedExperience.interview_rounds.map((round: any, idx: number) => (
                            <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">
                              • {round.round_name || round.round_type || `Round ${idx + 1}`}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedExperience.questions_asked && (
                      <div>
                        <strong className="text-gray-700 dark:text-gray-300">Questions Asked:</strong>
                        <div className="mt-2 space-y-2">
                          {Object.entries(selectedExperience.questions_asked).map(([category, questions]) => (
                            <div key={category}>
                              <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase">
                                {category}:
                              </p>
                              <ul className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                                {Array.isArray(questions) && questions.slice(0, 3).map((q: string, i: number) => (
                                  <li key={i}>• {q}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedExperience.preparation_strategy && (
                      <div>
                        <strong className="text-gray-700 dark:text-gray-300">Preparation Strategy:</strong>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {selectedExperience.preparation_strategy}
                        </p>
                      </div>
                    )}

                    {selectedExperience.resources_followed && selectedExperience.resources_followed.length > 0 && (
                      <div>
                        <strong className="text-gray-700 dark:text-gray-300">Resources:</strong>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedExperience.resources_followed.map((resource: string, idx: number) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded text-xs"
                            >
                              {resource}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedExperience.rejection_reasons && (
                      <div>
                        <strong className="text-gray-700 dark:text-gray-300">Rejection Reasons:</strong>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {selectedExperience.rejection_reasons}
                        </p>
                      </div>
                    )}

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Shared on {new Date(selectedExperience.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card">
                  <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                    Click on an experience to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
