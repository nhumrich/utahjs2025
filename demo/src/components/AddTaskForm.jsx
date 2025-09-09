import React, { useState } from 'react'
import { Plus } from 'lucide-react'

export function AddTaskForm({ onAddTask, isSubmitting = false, availableTasks = [] }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [blockedBy, setBlockedBy] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    
    const taskData = {
      title: title.trim(),
      priority,
      blockedBy: blockedBy ? parseInt(blockedBy) : null
    }
    
    onAddTask(taskData)
    setTitle('')
    setPriority('medium')
    setBlockedBy('')
    setIsExpanded(false)
  }

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.75rem',
          border: '2px dashed #ddd',
          borderRadius: '8px',
          background: 'none',
          color: '#666',
          cursor: 'pointer',
          width: '100%',
          fontSize: '0.9rem'
        }}
      >
        <Plus size={16} />
        Add new task
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{
      border: '2px solid #007bff',
      borderRadius: '8px',
      padding: '1rem',
      background: '#f8f9fa'
    }}>
      <div style={{ marginBottom: '0.75rem' }}>
        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          autoFocus
          style={{
            width: '100%',
            padding: '0.5rem',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '0.9rem'
          }}
        />
      </div>
      
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: '0.8rem', color: '#666', display: 'block', marginBottom: '0.25rem' }}>
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '0.25rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '0.8rem'
            }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: '0.8rem', color: '#666', display: 'block', marginBottom: '0.25rem' }}>
            Blocked by
          </label>
          <select
            value={blockedBy}
            onChange={(e) => setBlockedBy(e.target.value)}
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '0.25rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '0.8rem'
            }}
          >
            <option value="">None</option>
            {availableTasks.filter(task => !task.completed).map(task => (
              <option key={task.id} value={task.id}>
                Task #{task.id}: {task.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          type="submit"
          disabled={!title.trim() || isSubmitting}
          style={{
            padding: '0.5rem 1rem',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: !title.trim() || isSubmitting ? 'not-allowed' : 'pointer',
            opacity: !title.trim() || isSubmitting ? 0.6 : 1,
            fontSize: '0.8rem'
          }}
        >
          {isSubmitting ? 'Adding...' : 'Add Task'}
        </button>
        <button
          type="button"
          onClick={() => setIsExpanded(false)}
          disabled={isSubmitting}
          style={{
            padding: '0.5rem 1rem',
            background: 'none',
            color: '#666',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.8rem'
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}