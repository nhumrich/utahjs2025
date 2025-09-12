import React from 'react'

// Mock GraphQL client that simulates typical GraphQL patterns
// In reality, this would be Apollo Client talking to a real GraphQL server

const mockData = {
  tasks: [
    { id: 1, title: "Design system architecture", completed: false, priority: "high" },
    { id: 2, title: "Set up development environment", completed: true, priority: "medium" },
    { id: 3, title: "Implement user authentication", completed: false, priority: "high" },
    { id: 4, title: "Create dashboard UI", completed: false, priority: "medium" },
    { id: 5, title: "Add team collaboration features", completed: false, priority: "low" }
  ],
  leaderboard: [
    { name: 'Alex', completed: 12, points: 340 },
    { name: 'Sarah', completed: 8, points: 280 },
    { name: 'You', completed: 1, points: 50 }
  ]
}

// Simulate GraphQL queries
const resolvers = {
  // Single query that fetches everything - GraphQL's main strength
  getDashboardData: async () => {
    await new Promise(resolve => setTimeout(resolve, 800)) // Simulate network
    
    const tasks = mockData.tasks
    const completed = tasks.filter(task => task.completed).length
    const progress = completed / tasks.length
    const teamStats = {
      completedToday: completed,
      totalTasks: tasks.length,
      highPriorityRemaining: tasks.filter(task => task.priority === 'high' && !task.completed).length,
      teamProductivity: Math.round(progress * 100)
    }

    return {
      tasks,
      progress,
      teamStats,
      leaderboard: mockData.leaderboard
    }
  }
}

// Simulate GraphQL mutations
const mutations = {
  completeTask: async (taskId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Update the task
    const taskIndex = mockData.tasks.findIndex(t => t.id === taskId)
    if (taskIndex !== -1) {
      mockData.tasks[taskIndex].completed = !mockData.tasks[taskIndex].completed
    }
    
    // Update leaderboard
    const userCompleted = mockData.tasks.filter(task => task.completed).length
    mockData.leaderboard = mockData.leaderboard.map(user => 
      user.name === 'You' 
        ? { ...user, completed: userCompleted, points: userCompleted * 50 }
        : user
    ).sort((a, b) => b.points - a.points)

    return { success: true, taskId }
  },

  deleteTask: async (taskId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    mockData.tasks = mockData.tasks.filter(task => task.id !== taskId)
    
    // Update leaderboard
    const userCompleted = mockData.tasks.filter(task => task.completed).length
    mockData.leaderboard = mockData.leaderboard.map(user => 
      user.name === 'You' 
        ? { ...user, completed: userCompleted, points: userCompleted * 50 }
        : user
    ).sort((a, b) => b.points - a.points)

    return { success: true, taskId }
  },

  addTask: async (taskData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newTask = {
      id: Math.max(...mockData.tasks.map(t => t.id)) + 1,
      title: taskData.title,
      completed: false,
      priority: taskData.priority || 'medium',
      blocked: taskData.blockedBy ? true : false,
      blockedBy: taskData.blockedBy
    }
    
    mockData.tasks.push(newTask)

    return { success: true, task: newTask }
  }
}

// Mock Apollo Client-like interface
export class MockGraphQLClient {
  constructor() {
    this.cache = new Map()
    this.subscribers = new Map()
  }

  // Simulate useQuery hook
  useQuery(queryName, options = {}) {
    const [data, setData] = React.useState(null)
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState(null)

    const executeQuery = async () => {
      try {
        setLoading(true)
        const result = await resolvers[queryName]()
        setData(result)
        this.cache.set(queryName, result)
        this.notifySubscribers(queryName, result)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    React.useEffect(() => {
      if (!this.cache.has(queryName) || !options.skip) {
        executeQuery()
      } else {
        setData(this.cache.get(queryName))
        setLoading(false)
      }

      // Subscribe to cache updates
      const unsubscribe = this.subscribe(queryName, (newData) => {
        setData(newData)
      })

      return unsubscribe
    }, [queryName])

    return { 
      data, 
      loading, 
      error,
      refetch: executeQuery 
    }
  }

  // Simulate useMutation hook
  useMutation(mutationName) {
    const [loading, setLoading] = React.useState(false)
    const [error, setError] = React.useState(null)

    const executeMutation = async (variables) => {
      try {
        setLoading(true)
        setError(null)
        const result = await mutations[mutationName](variables)
        
        // After mutation, typically need to refetch or update cache
        // This is where GraphQL's complexity shows - cache management
        await this.invalidateQueries(['getDashboardData'])
        
        return result
      } catch (err) {
        setError(err)
        throw err
      } finally {
        setLoading(false)
      }
    }

    return [executeMutation, { loading, error }]
  }

  // Cache invalidation - the tricky part of GraphQL
  async invalidateQueries(queryNames) {
    for (const queryName of queryNames) {
      if (resolvers[queryName]) {
        try {
          const newData = await resolvers[queryName]()
          this.cache.set(queryName, newData)
          this.notifySubscribers(queryName, newData)
        } catch (err) {
          console.error(`Failed to invalidate query ${queryName}:`, err)
        }
      }
    }
  }

  subscribe(queryName, callback) {
    if (!this.subscribers.has(queryName)) {
      this.subscribers.set(queryName, new Set())
    }
    this.subscribers.get(queryName).add(callback)

    return () => {
      this.subscribers.get(queryName)?.delete(callback)
    }
  }

  notifySubscribers(queryName, data) {
    const callbacks = this.subscribers.get(queryName)
    if (callbacks) {
      callbacks.forEach(callback => callback(data))
    }
  }
}

// Global client instance
export const graphqlClient = new MockGraphQLClient()

// React hooks that use the client
export const useQuery = (queryName, options) => {
  return graphqlClient.useQuery(queryName, options)
}

export const useMutation = (mutationName) => {
  return graphqlClient.useMutation(mutationName)
}