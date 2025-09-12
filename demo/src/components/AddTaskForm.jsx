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
        className="flex items-center space-x-2 w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors text-gray-600 hover:text-gray-800"
      >
        <Plus size={16} />
        <span className="text-sm">Add new task</span>
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="p-3 border-2 border-blue-300 rounded-lg bg-blue-50">
      <div className="mb-3">
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          autoFocus
          className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        />
      </div>
      
      <div className="flex space-x-3 mb-3">
        <div className="flex-1">
          <label className="block text-xs text-gray-600 mb-1">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            disabled={isSubmitting}
            className="w-full px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        
        <div className="flex-1">
          <label className="block text-xs text-gray-600 mb-1">
            Blocked by
          </label>
          <select
            value={blockedBy}
            onChange={(e) => setBlockedBy(e.target.value)}
            disabled={isSubmitting}
            className="w-full px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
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

      <div className="flex space-x-2">
        <button
          type="submit"
          disabled={!title.trim() || isSubmitting}
          className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            'Add'
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            setIsExpanded(false)
            setTitle('')
            setPriority('medium')
            setBlockedBy('')
          }}
          disabled={isSubmitting}
          className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}