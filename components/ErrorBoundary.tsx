'use client'

import React, { ReactNode, useState } from 'react'

interface Props {
  children: ReactNode
}

export default function ErrorBoundary({ children }: Props) {
  const [hasError, setHasError] = useState(false)

  // Error boundary for async/promises is complex in React; use try-catch in components
  // This is a basic wrapper for caught errors
  const handleError = (error: Error) => {
    console.error('Error caught:', error)
    setHasError(true)
  }

  if (hasError) {
    return (
      <div
        style={{
          padding: '20px',
          backgroundColor: '#7f1d1d',
          color: '#fecaca',
          borderRadius: '8px',
          textAlign: 'center',
        }}
      >
        <h2>Something went wrong</h2>
        <p>Please refresh the page or try again later.</p>
        <button
          onClick={() => setHasError(false)}
          style={{
            padding: '8px 16px',
            marginTop: '10px',
            backgroundColor: '#dc2626',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Try Again
        </button>
      </div>
    )
  }

  return <>{children}</>
}