import React from 'react'
import { Link } from 'react-router-dom'

function Header({ user, onLogout }) {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">FE</span>
            </div>
            <span className="font-semibold text-gray-900">Founder Execution Planner</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-gray-700 text-sm">{user.name}</span>
            <button
              onClick={onLogout}
              className="text-gray-600 hover:text-gray-900 text-sm font-medium"
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header