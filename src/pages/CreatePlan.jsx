import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import Header from '../components/Header'

function CreatePlan({ user, onLogout }) {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/api/plans', {
        userId: user.id,
        title,
        description
      })

      if (response.success) {
        navigate(`/plan/${response.plan.id}`)
      } else {
        setError(response.message || 'Failed to create plan')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create Execution Plan</h1>
          <p className="text-gray-600 mt-1">Describe your startup idea to generate a structured execution plan</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Idea Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="e.g., AI-powered task manager for remote teams"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Idea Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                placeholder="Describe your idea, the problem it solves, and who it's for..."
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Be specific about the problem, target users, and key features you envision
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gray-900 text-white py-2 px-6 rounded-lg hover:bg-gray-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Generating plan...' : 'Generate Execution Plan'}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-2">What will be generated?</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Clear problem statement and target audience</li>
            <li>• Unique value proposition</li>
            <li>• 3–5 focused MVP features</li>
            <li>• Monetization strategy and competitive positioning</li>
            <li>• 30-day execution roadmap (week-by-week)</li>
            <li>• Suggested tech stack</li>
          </ul>
          <p className="text-sm text-blue-700 mt-3">All sections will be editable after generation.</p>
        </div>
      </main>
    </div>
  )
}

export default CreatePlan