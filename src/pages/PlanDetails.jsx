import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import Header from '../components/Header'
import EditableSection from '../components/EditableSection'

function PlanDetails({ user, onLogout }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState(null)

  useEffect(() => {
    loadPlan()
  }, [id])

  useEffect(() => {
    if (!plan || !plan.data) return

    const autoSaveInterval = setInterval(() => {
      savePlan()
    }, 30000)

    return () => clearInterval(autoSaveInterval)
  }, [plan])

  const loadPlan = async () => {
    try {
      const response = await api.get(`/api/plans/${id}`)
      if (response.success) {
        setPlan(response.plan)
      } else {
        navigate('/dashboard')
      }
    } catch (err) {
      console.error('Failed to load plan:', err)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const savePlan = async () => {
    if (!plan) return
    setSaving(true)

    try {
      const response = await api.put(`/api/plans/${id}`, {
        data: plan.data
      })
      if (response.success) {
        setLastSaved(new Date())
      }
    } catch (err) {
      console.error('Failed to save plan:', err)
    } finally {
      setSaving(false)
    }
  }

  const updateSection = (section, value) => {
    setPlan({
      ...plan,
      data: {
        ...plan.data,
        [section]: value
      }
    })
  }

  const exportAsMarkdown = () => {
    if (!plan) return

    const markdown = `# ${plan.title}

${plan.description}

---

## Problem Statement

${plan.data.problemStatement}

## Target Audience

${plan.data.targetAudience}

## Unique Value Proposition

${plan.data.valueProposition}

## MVP Features

${plan.data.mvpFeatures}

## Monetization Strategy

${plan.data.monetization}

## Competitive Positioning

${plan.data.competitive}

## 30-Day Execution Roadmap

${plan.data.roadmap}

## Suggested Tech Stack

${plan.data.techStack}
`

    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${plan.title.replace(/\s+/g, '-').toLowerCase()}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = () => {
    if (!plan) return

    const text = `${plan.title}\n\n${plan.description}\n\n---\n\nProblem Statement:\n${plan.data.problemStatement}\n\nTarget Audience:\n${plan.data.targetAudience}\n\nUnique Value Proposition:\n${plan.data.valueProposition}\n\nMVP Features:\n${plan.data.mvpFeatures}\n\nMonetization Strategy:\n${plan.data.monetization}\n\nCompetitive Positioning:\n${plan.data.competitive}\n\n30-Day Execution Roadmap:\n${plan.data.roadmap}\n\nSuggested Tech Stack:\n${plan.data.techStack}`

    navigator.clipboard.writeText(text).then(() => {
      alert('Plan copied to clipboard!')
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header user={user} onLogout={onLogout} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="text-gray-600">Loading plan...</div>
          </div>
        </div>
      </div>
    )
  }

  if (!plan) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-gray-600 hover:text-gray-900 flex items-center gap-1 mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
          
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{plan.title}</h1>
              <p className="text-gray-600 mt-2">{plan.description}</p>
            </div>
          </div>

          <div className="flex gap-3 items-center">
            <button
              onClick={savePlan}
              disabled={saving}
              className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 font-medium disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Now'}
            </button>
            <button
              onClick={copyToClipboard}
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium"
            >
              Copy to Clipboard
            </button>
            <button
              onClick={exportAsMarkdown}
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium"
            >
              Download Markdown
            </button>
            {lastSaved && (
              <span className="text-sm text-gray-500">
                Last saved: {lastSaved.toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <EditableSection
            title="Problem Statement"
            content={plan.data.problemStatement}
            onSave={(value) => updateSection('problemStatement', value)}
          />

          <EditableSection
            title="Target Audience"
            content={plan.data.targetAudience}
            onSave={(value) => updateSection('targetAudience', value)}
          />

          <EditableSection
            title="Unique Value Proposition"
            content={plan.data.valueProposition}
            onSave={(value) => updateSection('valueProposition', value)}
          />

          <EditableSection
            title="MVP Features"
            content={plan.data.mvpFeatures}
            onSave={(value) => updateSection('mvpFeatures', value)}
          />

          <EditableSection
            title="Monetization Strategy"
            content={plan.data.monetization}
            onSave={(value) => updateSection('monetization', value)}
          />

          <EditableSection
            title="Competitive Positioning"
            content={plan.data.competitive}
            onSave={(value) => updateSection('competitive', value)}
          />

          <EditableSection
            title="30-Day Execution Roadmap"
            content={plan.data.roadmap}
            onSave={(value) => updateSection('roadmap', value)}
            large
          />

          <EditableSection
            title="Suggested Tech Stack"
            content={plan.data.techStack}
            onSave={(value) => updateSection('techStack', value)}
          />
        </div>
      </main>
    </div>
  )
}

export default PlanDetails