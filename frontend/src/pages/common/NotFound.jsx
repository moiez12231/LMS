import React from 'react'
import { Link } from 'react-router-dom'
import { Home, Search } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <div className="text-9xl font-bold text-gray-200">404</div>
        <h1 className="text-3xl font-bold text-gray-900 mt-4">Page Not Found</h1>
        <p className="text-gray-600 mt-2">Oops! The page you're looking for doesn't exist.</p>
        <div className="flex items-center justify-center space-x-4 mt-8">
          <Link to="/dashboard" className="btn-primary flex items-center space-x-2">
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
          <button onClick={() => window.history.back()} className="btn-secondary">
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default NotFound