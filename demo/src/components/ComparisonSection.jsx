import React from 'react'
import { traditionalAPI, eventfulAPI, resetDemoData } from '../api/mockApi'

export function ComparisonSection() {
  const traditionalCount = traditionalAPI.getRequestCount()
  const eventfulCount = eventfulAPI.getRequestCount()

  const handleReset = () => {
    resetDemoData()
    traditionalAPI.clearNetworkLog()
    eventfulAPI.clearNetworkLog()
    // Force page reload to reset all state
    window.location.reload()
  }

  return (
    <div className="comparison-section">
      <h2>📊 Performance Comparison</h2>
      
      <div className="comparison-stats">
        <div className="comparison-stat traditional">
          <h3>Traditional API</h3>
          <div className="big-number">{traditionalCount}</div>
          <p>API calls made</p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
            Each user action triggers multiple refetches
          </p>
        </div>
        
        <div className="comparison-stat eventful">
          <h3>Eventful API</h3>
          <div className="big-number">{eventfulCount}</div>
          <p>API calls made</p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
            One action, one call, surgical updates
          </p>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button 
          className="demo-button primary"
          onClick={handleReset}
          style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
        >
          🔄 Reset Demo
        </button>
      </div>
      
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        background: '#f8f9fa', 
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Try This Demo Flow:</h3>
        <ol style={{ 
          textAlign: 'left', 
          maxWidth: '600px', 
          margin: '0 auto',
          lineHeight: '1.8'
        }}>
        </ol>
      </div>
    </div>
  )
}