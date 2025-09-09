import React, { useState } from 'react'
import { Check, Square, Users, TrendingUp, Target, Award, Plus } from 'lucide-react'

const Phase4Demo = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system architecture", completed: false },
    { id: 2, title: "Set up development environment", completed: true },
    { id: 3, title: "Implement user authentication", completed: false },
    { id: 4, title: "Create dashboard UI", completed: false },
    { id: 5, title: "Add team collaboration features", completed: false }
  ])

  const [progress, setProgress] = useState(20)
  const [teamStats, setTeamStats] = useState({
    completedToday: 1,
    totalTasks: 5,
    teamProductivity: 20,
    averageTime: '2.5 hrs'
  })
  const [leaderboard, setLeaderboard] = useState([
    { name: 'Alex', completed: 12, points: 340 },
    { name: 'Sarah', completed: 8, points: 280 },
    { name: 'You', completed: 1, points: 50 }
  ])

  const [isLoading, setIsLoading] = useState(false)
  const [loadingSteps, setLoadingSteps] = useState([])
  const [isAdding, setIsAdding] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  // Calculate values
  const calculateProgress = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    return Math.round((completed / taskList.length) * 100)
  }

  const calculateTeamStats = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    return {
      completedToday: completed,
      totalTasks: taskList.length,
      teamProductivity: Math.round((completed / taskList.length) * 100),
      averageTime: completed > 2 ? '1.8 hrs' : '2.5 hrs'
    }
  }

  const updateLeaderboard = (taskList) => {
    const userCompleted = taskList.filter(task => task.completed).length
    return leaderboard.map(user => 
      user.name === 'You' 
        ? { ...user, completed: userCompleted, points: userCompleted * 50 }
        : user
    ).sort((a, b) => b.points - a.points)
  }

  // Simulate complex orchestration
  const completeTask = async (taskId) => {
    setIsLoading(true)
    const steps = [
      'Updating task...',
      'Refreshing task list...',
      'Updating progress bar...',
      'Refreshing team stats...',
      'Updating leaderboard...'
    ]
    
    for (let i = 0; i < steps.length; i++) {
      setLoadingSteps(steps.slice(0, i + 1))
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Update data step by step
      if (i === 0) {
        // Update task
        const updatedTasks = tasks.map(task => 
          task.id === taskId 
            ? { ...task, completed: !task.completed }
            : task
        )
        setTasks(updatedTasks)
      } else if (i === 2) {
        // Update progress
        const newProgress = calculateProgress(tasks)
        setProgress(newProgress)
      } else if (i === 3) {
        // Update team stats
        const newStats = calculateTeamStats(tasks)
        setTeamStats(newStats)
      } else if (i === 4) {
        // Update leaderboard
        const newLeaderboard = updateLeaderboard(tasks)
        setLeaderboard(newLeaderboard)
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
      'Updating progress bar...',
      'Refreshing team stats...',
      'Updating leaderboard...'
    ]
    
    for (let i = 0; i < steps.length; i++) {
      setLoadingSteps(steps.slice(0, i + 1))
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Update data step by step
      if (i === 0) {
        // Add task
        const newTask = {
          id: Math.max(...tasks.map(t => t.id)) + 1,
          title: newTaskTitle.trim(),
          completed: false
        }
        const updatedTasks = [...tasks, newTask]
        setTasks(updatedTasks)
      } else if (i === 2) {
        // Update progress
        const newProgress = calculateProgress([...tasks, { completed: false }])
        setProgress(newProgress)
      } else if (i === 3) {
        // Update team stats
        const newStats = calculateTeamStats([...tasks, { completed: false }])
        setTeamStats(newStats)
      } else if (i === 4) {
        // Update leaderboard (no change for adding uncompleted task)
        // const newLeaderboard = updateLeaderboard([...tasks, { completed: false }])
        // setLeaderboard(newLeaderboard)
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
    <div className="max-w-5xl mx-auto">
      <h3 className="text-xl font-semibold mb-6 text-center">Team Features - The Orchestration Nightmare</h3>
      
      {/* Loading Status */}
      {(isLoading || isAdding) && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">API Orchestration in Progress:</h4>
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
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Task List */}
        <div className="lg:col-span-2">
          <h4 className="font-semibold mb-4 flex items-center">
            <Target className="mr-2" size={20} />
            Tasks
          </h4>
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

        {/* Stats Panel */}
        <div className="space-y-4">
          {/* Progress */}
          <div className="bg-white p-4 rounded-lg border">
            <h5 className="font-medium mb-2 flex items-center text-sm">
              <TrendingUp className="mr-2" size={16} />
              Progress
            </h5>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-lg font-semibold text-gray-900">{progress}%</div>
          </div>

          {/* Team Stats */}
          <div className="bg-white p-4 rounded-lg border">
            <h5 className="font-medium mb-3 flex items-center text-sm">
              <Users className="mr-2" size={16} />
              Team Stats
            </h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Completed Today:</span>
                <span className="font-medium">{teamStats.completedToday}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Tasks:</span>
                <span className="font-medium">{teamStats.totalTasks}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Productivity:</span>
                <span className="font-medium">{teamStats.teamProductivity}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg Time:</span>
                <span className="font-medium">{teamStats.averageTime}</span>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="bg-white p-4 rounded-lg border">
            <h5 className="font-medium mb-3 flex items-center text-sm">
              <Award className="mr-2" size={16} />
              Leaderboard
            </h5>
            <div className="space-y-2">
              {leaderboard.map((user, index) => (
                <div key={user.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === 0 ? 'bg-yellow-100 text-yellow-800' :
                      index === 1 ? 'bg-gray-100 text-gray-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {index + 1}
                    </span>
                    <span className={user.name === 'You' ? 'font-medium' : ''}>{user.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{user.points} pts</div>
                    <div className="text-xs text-gray-500">{user.completed} tasks</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Phase4Demo