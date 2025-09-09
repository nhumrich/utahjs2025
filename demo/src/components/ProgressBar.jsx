import React from 'react'

export function ProgressBar({ progress, isLoading }) {
  return (
    <div className="progress-section" style={{ position: 'relative' }}>
      <div className="progress-label">Team Progress</div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress * 100}%` }}
        ></div>
      </div>
      <div className="progress-text">
        {Math.round(progress * 100)}% complete
      </div>
      
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
        </div>
      )}
    </div>
  )
}