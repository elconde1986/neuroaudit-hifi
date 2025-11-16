import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div>
      <div className="page-title">Not found</div>
      <div className="page-subtitle">
        The route you hit is not wired in this prototype. Go back to the{' '}
        <Link to="/dashboard" style={{ textDecoration: 'underline' }}>
          dashboard
        </Link>
        .
      </div>
    </div>
  )
}
