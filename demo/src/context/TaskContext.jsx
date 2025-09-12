import React, { createContext, useContext, useState } from 'react'

const TaskContext = createContext()

export const useTaskContext = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider')
  }
  return context
}

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system architecture", completed: false },
    { id: 2, title: "Set up development environment", completed: true },
    { id: 3, title: "Implement user authentication", completed: false },
    { id: 4, title: "Create dashboard UI", completed: false },
    { id: 5, title: "Add team collaboration features", completed: false }
  ])

  const [leaderboard, setLeaderboard] = useState([
    { name: 'Alex', completed: 12, points: 340 },
    { name: 'Sarah', completed: 8, points: 280 },
    { name: 'You', completed: 1, points: 50 }
  ])

  const [loading, setLoading] = useState({
    completingTaskId: null,
    isAddingTask: false,
    isProgressLoading: false,
    isStatsLoading: false,
    isLeaderboardLoading: false
  })

  // Helper functions (same logic as before)
  const calculateProgress = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    return completed / taskList.length
  }

  const calculateTeamStats = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    const highPriority = taskList.filter(task => task.priority === 'high' && !task.completed).length
    return {
      completedToday: completed,
      totalTasks: taskList.length,
      highPriorityRemaining: highPriority,
      teamProductivity: Math.round((completed / taskList.length) * 100)
    }
  }

  const updateLeaderboard = (taskList) => {
    const userCompleted = taskList.filter(task => task.completed).length
    const newLeaderboard = leaderboard.map(user => 
      user.name === 'You' 
        ? { ...user, completed: userCompleted, points: userCompleted * 50 }
        : user
    ).sort((a, b) => b.points - a.points)
    setLeaderboard(newLeaderboard)
  }

  // Actions with all the coordination logic
  const completeTask = async (taskId) => {
    setLoading(prev => ({ ...prev, completingTaskId: taskId }))
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    )
    setTasks(updatedTasks)
    setLoading(prev => ({ ...prev, completingTaskId: null }))
    
    // Manual coordination of all related updates
    setLoading(prev => ({ ...prev, isProgressLoading: true }))
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isProgressLoading: false }))
    
    setLoading(prev => ({ ...prev, isStatsLoading: true }))
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isStatsLoading: false }))
    
    setLoading(prev => ({ ...prev, isLeaderboardLoading: true }))
    updateLeaderboard(updatedTasks)
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isLeaderboardLoading: false }))
  }

  const deleteTask = async (taskId) => {
    setLoading(prev => ({ ...prev, completingTaskId: taskId }))
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const updatedTasks = tasks.filter(task => task.id !== taskId)
    setTasks(updatedTasks)
    setLoading(prev => ({ ...prev, completingTaskId: null }))
    
    // Same manual coordination as complete
    setLoading(prev => ({ ...prev, isProgressLoading: true }))
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isProgressLoading: false }))
    
    setLoading(prev => ({ ...prev, isStatsLoading: true }))
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isStatsLoading: false }))
    
    setLoading(prev => ({ ...prev, isLeaderboardLoading: true }))
    updateLeaderboard(updatedTasks)
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isLeaderboardLoading: false }))
  }

  const addTask = async (taskData) => {
    setLoading(prev => ({ ...prev, isAddingTask: true }))
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newTask = {
      id: Math.max(...tasks.map(t => t.id)) + 1,
      title: taskData.title,
      completed: false,
      priority: taskData.priority || 'medium',
      blocked: taskData.blockedBy ? true : false,
      blockedBy: taskData.blockedBy
    }
    
    const updatedTasks = [...tasks, newTask]
    setTasks(updatedTasks)
    setLoading(prev => ({ ...prev, isAddingTask: false }))
    
    // Update progress and stats
    setLoading(prev => ({ ...prev, isProgressLoading: true }))
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isProgressLoading: false }))
    
    setLoading(prev => ({ ...prev, isStatsLoading: true }))
    await new Promise(resolve => setTimeout(resolve, 400))
    setLoading(prev => ({ ...prev, isStatsLoading: false }))
  }

  const value = {
    // State
    tasks,
    leaderboard,
    loading,
    
    // Computed values
    progress: calculateProgress(tasks),
    teamStats: calculateTeamStats(tasks),
    
    // Actions
    completeTask,
    deleteTask,
    addTask
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}