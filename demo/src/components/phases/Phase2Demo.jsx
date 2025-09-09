import React, { useState } from 'react'
import { Check, Square, Plus } from 'lucide-react'

const Phase2Demo = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Buy milk", completed: false },
    { id: 2, title: "Walk dog", completed: true },
    { id: 3, title: "Read emails", completed: false },
    { id: 4, title: "Call mom", completed: false },
    { id: 5, title: "Finish presentation", completed: false }
  ])

  const [progress, setProgress] = useState(20)
  const [isLoading, setIsLoading] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const calculateProgress = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    return Math.round((completed / taskList.length) * 100)
  }

  const completeTask = async (taskId) => {
    setIsLoading(true)
    
    await new Promise(resolve => setTimeout(resolve, 600))
    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    )
    setTasks(updatedTasks)
    
    await new Promise(resolve => setTimeout(resolve, 400))
    const newProgress = calculateProgress(updatedTasks)
    setProgress(newProgress)
    
    setIsLoading(false)
  }

  const addTask = async () => {
    if (!newTaskTitle.trim()) return
    
    setIsAdding(true)
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const newTask = {
      id: Math.max(...tasks.map(t => t.id)) + 1,
      title: newTaskTitle.trim(),
      completed: false
    }
    
    const updatedTasks = [...tasks, newTask]
    setTasks(updatedTasks)
    
    // Update progress after adding task
    await new Promise(resolve => setTimeout(resolve, 400))
    const newProgress = calculateProgress(updatedTasks)
    setProgress(newProgress)
    
    setNewTaskTitle('')
    setShowAddForm(false)
    setIsAdding(false)
  }

  const handleAddFormSubmit = (e) => {
    e.preventDefault()
    addTask()
  }

  return (
    <div className="max-w-3xl mx-auto">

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

      <div className="space-y-3 mb-8">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-center space-x-3 p-4 rounded-lg border transition-all ${
              task.completed 
                ? 'bg-green-50 border-green-200' 
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
          >
            <button
              onClick={() => completeTask(task.id)}
              disabled={isLoading}
              className={`flex items-center justify-center w-6 h-6 rounded border-2 transition-colors ${
                isLoading 
                  ? 'opacity-50 cursor-not-allowed'
                  : task.completed
                  ? 'bg-green-600 border-green-600 text-white'
                  : 'border-gray-300 hover:border-green-500'
              }`}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              ) : task.completed ? (
                <Check size={14} />
              ) : (
                <Square size={14} className="opacity-0" />
              )}
            </button>
            
            <span
              className={`flex-1 transition-all ${
                task.completed 
                  ? 'text-green-700 line-through' 
                  : 'text-gray-900'
              }`}
            >
              {task.title}
            </span>
          </div>
        ))}
      </div>

      {/* Add Task Section */}
      <div className="mt-6">
        {!showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors text-gray-600 hover:text-gray-800"
          >
            <Plus size={20} />
            <span>Add new task</span>
          </button>
        ) : (
          <form onSubmit={handleAddFormSubmit} className="p-4 border-2 border-blue-300 rounded-lg bg-blue-50">
            <div className="flex space-x-3">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Enter task title..."
                disabled={isAdding}
                autoFocus
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!newTaskTitle.trim() || isAdding}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isAdding ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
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
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default Phase2Demo