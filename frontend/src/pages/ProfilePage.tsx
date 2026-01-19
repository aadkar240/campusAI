import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { usersAPI } from '../api/users'
import { useAuthStore } from '../store/authStore'
import { useState } from 'react'
import React from 'react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { User, Linkedin, Github, GraduationCap, CheckCircle2 } from 'lucide-react'

export default function ProfilePage() {
  const { updateUser } = useAuthStore()
  const queryClient = useQueryClient()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    linkedin_id: '',
    github_id: '',
    college_name: '',
  })

  const { data: user, isLoading } = useQuery({
    queryKey: ['user-profile'],
    queryFn: usersAPI.getMe,
  })

  // Update form data when user is loaded
  React.useEffect(() => {
    if (user) {
      setFormData({
        full_name: user.full_name || '',
        linkedin_id: user.linkedin_id || '',
        github_id: user.github_id || '',
        college_name: user.college_name || '',
      })
    }
  }, [user])

  const { data: completion } = useQuery({
    queryKey: ['profile-completion'],
    queryFn: usersAPI.getProfileCompletion,
  })

  const updateMutation = useMutation({
    mutationFn: usersAPI.updateProfile,
    onSuccess: (data) => {
      updateUser(data)
      queryClient.invalidateQueries({ queryKey: ['user-profile'] })
      queryClient.invalidateQueries({ queryKey: ['profile-completion'] })
      setIsEditing(false)
      toast.success('Profile updated successfully!')
    },
    onError: () => {
      toast.error('Failed to update profile')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateMutation.mutate(formData)
  }

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>
  }

  const completionPercentage = completion?.percentage || 0

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Profile</h1>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="btn-primary">
            Edit Profile
          </button>
        )}
      </div>

      {/* Profile Completion Bar */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Profile Completion
          </span>
          <span className="text-sm font-semibold text-primary-600">
            {completionPercentage}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.5 }}
            className="bg-primary-600 h-3 rounded-full"
          />
        </div>
        {completionPercentage < 100 && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Complete your profile to unlock all features
          </p>
        )}
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <User className="w-4 h-4 inline mr-2" />
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            disabled={!isEditing}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Linkedin className="w-4 h-4 inline mr-2" />
            LinkedIn ID
          </label>
          <input
            type="text"
            value={formData.linkedin_id}
            onChange={(e) => setFormData({ ...formData, linkedin_id: e.target.value })}
            disabled={!isEditing}
            className="input-field"
            placeholder="your-linkedin-id"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Github className="w-4 h-4 inline mr-2" />
            GitHub ID
          </label>
          <input
            type="text"
            value={formData.github_id}
            onChange={(e) => setFormData({ ...formData, github_id: e.target.value })}
            disabled={!isEditing}
            className="input-field"
            placeholder="your-github-id"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <GraduationCap className="w-4 h-4 inline mr-2" />
            College Name
          </label>
          <input
            type="text"
            value={formData.college_name}
            onChange={(e) => setFormData({ ...formData, college_name: e.target.value })}
            disabled={!isEditing}
            className="input-field"
            placeholder="Your college name"
          />
        </div>

        {isEditing && (
          <div className="flex space-x-4">
            <button type="submit" className="btn-primary" disabled={updateMutation.isPending}>
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false)
                setFormData({
                  full_name: user?.full_name || '',
                  linkedin_id: user?.linkedin_id || '',
                  github_id: user?.github_id || '',
                  college_name: user?.college_name || '',
                })
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        )}
      </form>

      {completionPercentage === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
        >
          <div className="flex items-center space-x-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            <div>
              <h3 className="font-semibold text-green-900 dark:text-green-100">
                Profile Complete!
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                Your profile is 100% complete. You can now access all features.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
