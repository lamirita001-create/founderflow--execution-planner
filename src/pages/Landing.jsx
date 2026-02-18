import React from 'react'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">FE</span>
                </div>
                <span className="font-semibold text-gray-900">Founder Execution Planner</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-700 hover:text-gray-900 font-medium">
                Log in
              </Link>
              <Link to="/signup" className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 font-medium">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Turn startup ideas into structured execution plans
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              AI-powered planning tool for founders. Generate actionable roadmaps, define MVPs, and execute with clarity.
            </p>
            <Link to="/signup" className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 font-semibold text-lg">
              Get started free
            </Link>
          </div>

          <div className="mt-24 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Strategy</h3>
              <p className="text-gray-600">
                Generate problem statements, value props, and MVP features tailored to your idea.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">30-Day Roadmap</h3>
              <p className="text-gray-600">
                Week-by-week execution plan to take your idea from concept to launch.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Export & Share</h3>
              <p className="text-gray-600">
                Download plans as Markdown or PDF. Copy to clipboard for easy sharing.
              </p>
            </div>
          </div>

          <div className="mt-24 bg-gray-50 border border-gray-200 rounded-2xl p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              Built for founders who ship
            </h2>
            <p className="text-lg text-gray-600 text-center mb-8">
              Stop overthinking. Start executing. Save unlimited plans, iterate fast, and build with confidence.
            </p>
            <div className="text-center">
              <Link to="/signup" className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 font-semibold">
                Create your first plan
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-200 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-500 text-sm">
            © 2026 Founder Execution Planner. Built for builders.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Landing