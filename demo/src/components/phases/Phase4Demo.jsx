import React, { useState } from 'react'
import { TaskList } from '../TaskList'
import { StatsPanel } from '../StatsPanel'

const Phase4Demo = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system architecture", completed: false },
    { id: 2, title: "Set up development environment", completed: true },
    { id: 3, title: "Implement user authentication", completed: false },
    { id: 4, title: "Create dashboard UI", completed: false },
    { id: 5, title: "Add team collaboration features", completed: false }
  ])

  const [completingTaskId, setCompletingTaskId] = useState(null)
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [isProgressLoading, setIsProgressLoading] = useState(false)
  const [isStatsLoading, setIsStatsLoading] = useState(false)
  const [isLeaderboardLoading, setIsLeaderboardLoading] = useState(false)

  const [leaderboard, setLeaderboard] = useState([
    { name: 'Alex', completed: 12, points: 340 },
    { name: 'Sarah', completed: 8, points: 280 },
    { name: 'You', completed: 1, points: 50 }
  ])


  const updateLeaderboard = (taskList) => {
    const userCompleted = taskList.filter(task => task.completed).length
    return leaderboard.map(user => 
      user.name === 'You' 
        ? { ...user, completed: userCompleted, points: userCompleted * 50 }
        : user
    ).sort((a, b) => b.points - a.points)
  }

  const completeTask = async (taskId) => {
    setCompletingTaskId(taskId)
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    )
    setTasks(updatedTasks)
    setCompletingTaskId(null)
    
    // Update all components with staggered loading
    setIsProgressLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsProgressLoading(false)
    
    setIsStatsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsStatsLoading(false)
    
    setIsLeaderboardLoading(true)
    const newLeaderboard = updateLeaderboard(updatedTasks)
    setLeaderboard(newLeaderboard)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsLeaderboardLoading(false)
  }

  const deleteTask = async (taskId) => {
    // Set the completing state to show loading on the task being deleted
    setCompletingTaskId(taskId)
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const updatedTasks = tasks.filter(task => task.id !== taskId)
    setTasks(updatedTasks)
    setCompletingTaskId(null)
    
    // Update all components with staggered loading (same as complete)
    setIsProgressLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsProgressLoading(false)
    
    setIsStatsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsStatsLoading(false)
    
    setIsLeaderboardLoading(true)
    const newLeaderboard = updateLeaderboard(updatedTasks)
    setLeaderboard(newLeaderboard)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsLeaderboardLoading(false)
  }

  const addTask = async (taskData) => {
    setIsAddingTask(true)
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
    setIsAddingTask(false)
    
    // Update components with staggered loading
    setIsProgressLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsProgressLoading(false)
    
    setIsStatsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsStatsLoading(false)
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Task List */}
        <div className="lg:col-span-2">
          <TaskList
            tasks={tasks}
            onCompleteTask={completeTask}
            onDeleteTask={deleteTask} // Phase 4 has delete functionality
            onAddTask={addTask}
            completingTaskId={completingTaskId}
            isAddingTask={isAddingTask}
          />
        </div>

        {/* Stats Panel */}
        <StatsPanel
          tasks={tasks}
          leaderboard={leaderboard}
          isProgressLoading={isProgressLoading}
          isStatsLoading={isStatsLoading}
          isLeaderboardLoading={isLeaderboardLoading}
        />
      </div>
    </div>
  )
}

export default Phase4Demo