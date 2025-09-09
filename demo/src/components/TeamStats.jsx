import React from 'react'

export function TeamStats({ stats, isLoading }) {
  const {
    completedToday = 0,
    totalTasks = 0,
    highPriorityRemaining = 0,
    teamProductivity = 0
  } = stats

  return (
    <div className="stats-section" style={{ position: 'relative' }}>
      <h4>Team Statistics</h4>
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-value">{completedToday}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{totalTasks}</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{highPriorityRemaining}</div>
          <div className="stat-label">High Priority</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{teamProductivity}%</div>
          <div className="stat-label">Productivity</div>
        </div>
      </div>
      
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
        </div>
      )}
    </div>
  )
}