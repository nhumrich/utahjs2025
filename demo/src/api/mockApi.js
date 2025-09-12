// Mock data for demo
let tasks = [
  { 
    id: 1, 
    title: "Design system architecture", 
    completed: false, 
    blockedBy: null,
    priority: "high"
  },
  { 
    id: 2, 
    title: "Set up development environment", 
    completed: false, 
    blockedBy: 1,
    priority: "medium"
  },
  { 
    id: 3, 
    title: "Implement user authentication", 
    completed: false, 
    blockedBy: 2,
    priority: "high"
  },
  { 
    id: 4, 
    title: "Create task management UI", 
    completed: false, 
    blockedBy: 3,
    priority: "medium"
  },
  { 
    id: 5, 
    title: "Add team collaboration features", 
    completed: false, 
    blockedBy: 4,
    priority: "low"
  },
  { 
    id: 6, 
    title: "Write documentation", 
    completed: false, 
    blockedBy: null,
    priority: "low"
  }
]

let networkLog = []
let requestCount = 0
let nextTaskId = 7

// Helper functions
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const logRequest = (method, url, type = 'request') => {
  requestCount++
  const timestamp = new Date().toLocaleTimeString()
  const entry = `[${timestamp}] ${method} ${url}`
  networkLog.push({ id: requestCount, entry, type, timestamp })
  console.log(entry)
  return requestCount
}

const logResponse = (requestId, data, type = 'response') => {
  const timestamp = new Date().toLocaleTimeString()
  const entry = `[${timestamp}] Response: ${JSON.stringify(data)}`
  networkLog.push({ id: requestId, entry, type, timestamp })
  console.log(entry)
}

const calculateProgress = () => {
  const completedTasks = tasks.filter(task => task.completed).length
  return completedTasks / tasks.length
}

const getUnblockedTasks = (completedTaskId) => {
  return tasks.filter(task => task.blockedBy === completedTaskId)
}

const getTeamStats = () => {
  const completed = tasks.filter(task => task.completed).length
  const total = tasks.length
  const highPriority = tasks.filter(task => task.priority === 'high' && !task.completed).length
  
  return {
    completedToday: completed,
    totalTasks: total,
    highPriorityRemaining: highPriority,
    teamProductivity: Math.round((completed / total) * 100)
  }
}

const isTaskBlocked = (task) => {
  if (!task.blockedBy) return false
  const blockingTask = tasks.find(t => t.id === task.blockedBy)
  return blockingTask && !blockingTask.completed
}

// Traditional API (multiple endpoints)
export const traditionalAPI = {
  async getTasks() {
    const requestId = logRequest('GET', '/api/tasks')
    await delay(300)
    const availableTasks = tasks.map(task => ({
      ...task,
      blocked: isTaskBlocked(task)
    }))
    logResponse(requestId, availableTasks)
    return availableTasks
  },

  async getProgress() {
    const requestId = logRequest('GET', '/api/progress')
    await delay(200)
    const progress = calculateProgress()
    logResponse(requestId, { value: progress })
    return { value: progress }
  },

  async getTeamStats() {
    const requestId = logRequest('GET', '/api/team-stats')
    await delay(250)
    const stats = getTeamStats()
    logResponse(requestId, stats)
    return stats
  },

  async completeTask(taskId) {
    const requestId = logRequest('PUT', `/api/tasks/${taskId}/complete`)
    await delay(400)
    
    const task = tasks.find(t => t.id === taskId)
    if (task) {
      task.completed = true
    }
    
    logResponse(requestId, { success: true })
    return { success: true }
  },

  async deleteTask(taskId) {
    const requestId = logRequest('DELETE', `/api/tasks/${taskId}`)
    await delay(300)
    
    tasks = tasks.filter(t => t.id !== taskId)
    
    logResponse(requestId, { success: true })
    return { success: true }
  },

  async createTask(taskData) {
    const requestId = logRequest('POST', '/api/tasks')
    await delay(350)
    
    const newTask = {
      id: nextTaskId++,
      title: taskData.title,
      completed: false,
      blockedBy: taskData.blockedBy || null,
      priority: taskData.priority || 'medium'
    }
    
    tasks.push(newTask)
    
    logResponse(requestId, newTask)
    return newTask
  },

  getNetworkLog() {
    return [...networkLog]
  },

  clearNetworkLog() {
    networkLog = []
    requestCount = 0
  },

  getRequestCount() {
    return requestCount
  }
}

// Eventful API (returns events)
export const eventfulAPI = {
  async getTasks() {
    const requestId = logRequest('GET', '/api/tasks')
    await delay(300)
    const availableTasks = tasks.map(task => ({
      ...task,
      blocked: isTaskBlocked(task)
    }))
    logResponse(requestId, availableTasks)
    return availableTasks
  },

  async getProgress() {
    const requestId = logRequest('GET', '/api/progress')
    await delay(200)
    const progress = calculateProgress()
    logResponse(requestId, { value: progress })
    return { value: progress }
  },

  async getTeamStats() {
    const requestId = logRequest('GET', '/api/team-stats')
    await delay(250)
    const stats = getTeamStats()
    logResponse(requestId, stats)
    return stats
  },

  async completeTask(taskId) {
    const requestId = logRequest('POST', `/api/tasks/${taskId}/complete`)
    await delay(400)
    
    const events = []
    const task = tasks.find(t => t.id === taskId)
    
    if (task) {
      task.completed = true
      events.push({
        topic: 'tasks',
        type: 'task.completed',
        taskId: taskId,
        task: { ...task, blocked: false }
      })

      // Check for unblocked tasks
      const unblockedTasks = getUnblockedTasks(taskId)
      unblockedTasks.forEach(unblockedTask => {
        events.push({
          topic: 'tasks',
          type: 'task.unblocked',
          taskId: unblockedTask.id,
          task: { ...unblockedTask, blocked: false }
        })
      })

      // Update progress
      const newProgress = calculateProgress()
      events.push({
        topic: 'progress',
        type: 'progress.updated',
        value: newProgress
      })

      // Update team stats
      const newStats = getTeamStats()
      events.push({
        topic: 'stats',
        type: 'team_stats.updated',
        stats: newStats
      })
    }

    const response = { events }
    logResponse(requestId, response)
    return response
  },

  async deleteTask(taskId) {
    const requestId = logRequest('DELETE', `/api/tasks/${taskId}`)
    await delay(300)
    
    const events = []
    const taskToDelete = tasks.find(t => t.id === taskId)
    
    if (taskToDelete) {
      // Remove the task
      tasks = tasks.filter(t => t.id !== taskId)
      events.push({
        topic: 'tasks',
        type: 'task.deleted',
        taskId: taskId
      })

      // Check for unblocked tasks
      const unblockedTasks = tasks.filter(task => task.blockedBy === taskId)
      unblockedTasks.forEach(task => {
        task.blockedBy = null
        events.push({
          topic: 'tasks',
          type: 'task.unblocked',
          taskId: task.id,
          task: { ...task, blocked: false }
        })
      })

      // Update progress
      const newProgress = calculateProgress()
      events.push({
        topic: 'progress',
        type: 'progress.updated',
        value: newProgress
      })

      // Update team stats
      const newStats = getTeamStats()
      events.push({
        topic: 'stats',
        type: 'team_stats.updated',
        stats: newStats
      })
    }

    const response = { events }
    logResponse(requestId, response)
    return response
  },

  async createTask(taskData) {
    const requestId = logRequest('POST', '/api/tasks')
    await delay(350)
    
    const events = []
    const newTask = {
      id: nextTaskId++,
      title: taskData.title,
      completed: false,
      blockedBy: taskData.blockedBy || null,
      priority: taskData.priority || 'medium'
    }
    
    tasks.push(newTask)
    
    // Add task creation event
    events.push({
      topic: 'tasks',
      type: 'task.created',
      task: { ...newTask, blocked: isTaskBlocked(newTask) }
    })

    // Update progress
    const newProgress = calculateProgress()
    events.push({
      topic: 'progress',
      type: 'progress.updated',
      value: newProgress
    })

    // Update team stats
    const newStats = getTeamStats()
    events.push({
      topic: 'stats',
      type: 'team_stats.updated',
      stats: newStats
    })

    const response = { events }
    logResponse(requestId, response)
    return response
  },

  getNetworkLog() {
    return [...networkLog]
  },

  clearNetworkLog() {
    networkLog = []
    requestCount = 0
  },

  getRequestCount() {
    return requestCount
  }
}

// Reset function for demo purposes
export const resetDemoData = () => {
  tasks = [
    { 
      id: 1, 
      title: "Design system architecture", 
      completed: false, 
      blockedBy: null,
      priority: "high"
    },
    { 
      id: 2, 
      title: "Set up development environment", 
      completed: false, 
      blockedBy: 1,
      priority: "medium"
    },
    { 
      id: 3, 
      title: "Implement user authentication", 
      completed: false, 
      blockedBy: 2,
      priority: "high"
    },
    { 
      id: 4, 
      title: "Create task management UI", 
      completed: false, 
      blockedBy: 3,
      priority: "medium"
    },
    { 
      id: 5, 
      title: "Add team collaboration features", 
      completed: false, 
      blockedBy: 4,
      priority: "low"
    },
    { 
      id: 6, 
      title: "Write documentation", 
      completed: false, 
      blockedBy: null,
      priority: "low"
    }
  ]
  
  networkLog = []
  requestCount = 0
  nextTaskId = 7
}