import React from 'react'
import { Trash2 } from 'lucide-react'

export function NetworkLog({ logs, onClear, title }) {
  return (
    <div className="network-log">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{title}</h3>
        <button
          onClick={onClear}
          style={{
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <Trash2 size={14} />
          Clear Log
        </button>
      </div>
      
      <div style={{ maxHeight: '200px', overflowY: 'auto', marginTop: '1rem' }}>
        {logs.length === 0 ? (
          <div style={{ color: '#95a5a6', fontStyle: 'italic' }}>
            No network activity yet...
          </div>
        ) : (
          logs.map((log, index) => (
            <div 
              key={`${log.id}-${index}`} 
              className={`network-entry ${log.type}`}
            >
              {log.entry}
            </div>
          ))
        )}
      </div>
    </div>
  )
}