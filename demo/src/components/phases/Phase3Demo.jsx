import React, { useState } from 'react'
import { Check, Square, Trash2, TrendingUp, Plus } from 'lucide-react'

const Phase3Demo = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system architecture", completed: false },
    { id: 2, title: "Set up development environment", completed: true },
    { id: 3, title: "Implement user authentication", completed: false },
    { id: 4, title: "Create dashboard UI", completed: false },
    { id: 5, title: "Add team collaboration features", completed: false },
    { id: 6, title: "Write documentation", completed: false }
  ])

  const [progress, setProgress] = useState(17)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingSteps, setLoadingSteps] = useState([])
  const [isAdding, setIsAdding] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const calculateProgress = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    return Math.round((completed / taskList.length) * 100)
  }

  const completeTask = async (taskId) => {
    setIsLoading(true)
    const steps = [
      'Updating task...',
      'Refreshing task list...',
      'Updating progress bar...'
    ]
    
    for (let i = 0; i < steps.length; i++) {
      setLoadingSteps(steps.slice(0, i + 1))
      await new Promise(resolve => setTimeout(resolve, 400))
      
      if (i === 0) {
        const updatedTasks = tasks.map(task => 
          task.id === taskId 
            ? { ...task, completed: !task.completed }
            : task
        )
        setTasks(updatedTasks)
      } else if (i === 2) {
        const newProgress = calculateProgress(tasks)
        setProgress(newProgress)
      }
    }
    
    setIsLoading(false)
    setLoadingSteps([])
  }

  const deleteTask = async (taskId) => {
    setIsLoading(true)
    const steps = [
      'Deleting task...',
      'Refreshing task list...',
      'Updating progress bar...'
    ]
    
    for (let i = 0; i < steps.length; i++) {
      setLoadingSteps(steps.slice(0, i + 1))
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (i === 0) {
        const updatedTasks = tasks.filter(task => task.id !== taskId)
        setTasks(updatedTasks)
      } else if (i === 2) {
        const newProgress = calculateProgress(tasks.filter(task => task.id !== taskId))
        setProgress(newProgress)
      }
    }
    
    setIsLoading(false)
    setLoadingSteps([])
  }

  const addTask = async () => {
    if (!newTaskTitle.trim()) return
    
    setIsAdding(true)
    const steps = [
      'Adding task...',
      'Refreshing task list...',
      'Updating progress bar...'
    ]
    
    for (let i = 0; i < steps.length; i++) {
      setLoadingSteps(steps.slice(0, i + 1))
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (i === 0) {
        const newTask = {
          id: Math.max(...tasks.map(t => t.id)) + 1,
          title: newTaskTitle.trim(),
          completed: false
        }
        
        const updatedTasks = [...tasks, newTask]
        setTasks(updatedTasks)
      } else if (i === 2) {
        const newProgress = calculateProgress([...tasks, { completed: false }])
        setProgress(newProgress)
      }
    }
    
    setNewTaskTitle('')
    setShowAddForm(false)
    setIsAdding(false)
    setLoadingSteps([])
  }

  const handleAddFormSubmit = (e) => {
    e.preventDefault()
    addTask()
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Loading Status */}
      {(isLoading || isAdding) && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">API Operations in Progress:</h4>
          <div className="space-y-1">
            {loadingSteps.map((step, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm text-blue-800">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm text-gray-600">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Task List */}
        <div className="lg:col-span-2">
          <h4 className="font-semibold mb-4">Tasks with Delete Actions</h4>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center space-x-3 p-3 rounded-lg border transition-all ${
                  task.completed 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <button
                  onClick={() => completeTask(task.id)}
                  disabled={isLoading || isAdding}
                  className={`flex items-center justify-center w-5 h-5 rounded border-2 transition-colors ${
                    isLoading || isAdding
                      ? 'opacity-50 cursor-not-allowed'
                      : task.completed
                      ? 'bg-green-600 border-green-600 text-white'
                      : 'border-gray-300 hover:border-green-500'
                  }`}
                >
                  {task.completed ? (
                    <Check size={12} />
                  ) : (
                    <Square size={12} className="opacity-0" />
                  )}
                </button>
                
                <span
                  className={`flex-1 text-sm transition-all ${
                    task.completed 
                      ? 'text-green-700 line-through' 
                      : 'text-gray-900'
                  }`}
                >
                  {task.title}
                </span>

                <button
                  onClick={() => deleteTask(task.id)}
                  disabled={isLoading || isAdding}
                  className={`flex items-center justify-center w-8 h-8 rounded border transition-colors ${
                    isLoading || isAdding
                      ? 'opacity-50 cursor-not-allowed border-gray-200'
                      : 'border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300'
                  }`}
                  title="Delete task"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Add Task Section */}
          <div className="mt-4">
            {!showAddForm ? (
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center space-x-2 w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors text-gray-600 hover:text-gray-800"
              >
                <Plus size={16} />
                <span className="text-sm">Add new task</span>
              </button>
            ) : (
              <form onSubmit={handleAddFormSubmit} className="p-3 border-2 border-blue-300 rounded-lg bg-blue-50">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Enter task title..."
                    disabled={isAdding}
                    autoFocus
                    className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!newTaskTitle.trim() || isAdding}
                    className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isAdding ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Add'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false)
                      setNewTaskTitle('')
                    }}
                    disabled={isAdding}
                    className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Info Panel */}
        <div>
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <h6 className="text-sm font-medium text-red-900 mb-1">The Problem:</h6>
            <p className="text-sm text-red-800">
              Every user action now triggers multiple API requests. Add, complete, or delete a task? 
              That's 3 separate API calls just to keep the UI in sync.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Phase3Demo