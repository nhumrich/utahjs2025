import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunks for task operations
export const completeTaskAsync = createAsyncThunk(
  'tasks/completeTask',
  async (taskId, { getState, dispatch }) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const { tasks } = getState().tasks
    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    )
    
    // Simulate cascading updates with delays
    dispatch(setProgressLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(setProgressLoading(false))
    
    dispatch(setStatsLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(setStatsLoading(false))
    
    dispatch(setLeaderboardLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(updateLeaderboard(updatedTasks))
    dispatch(setLeaderboardLoading(false))
    
    return updatedTasks
  }
)

export const deleteTaskAsync = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId, { getState, dispatch }) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const { tasks } = getState().tasks
    const updatedTasks = tasks.filter(task => task.id !== taskId)
    
    // Same cascading updates as complete
    dispatch(setProgressLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(setProgressLoading(false))
    
    dispatch(setStatsLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(setStatsLoading(false))
    
    dispatch(setLeaderboardLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(updateLeaderboard(updatedTasks))
    dispatch(setLeaderboardLoading(false))
    
    return updatedTasks
  }
)

export const addTaskAsync = createAsyncThunk(
  'tasks/addTask',
  async (taskData, { getState, dispatch }) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const { tasks } = getState().tasks
    const newTask = {
      id: Math.max(...tasks.map(t => t.id)) + 1,
      title: taskData.title,
      completed: false,
      priority: taskData.priority || 'medium',
      blocked: taskData.blockedBy ? true : false,
      blockedBy: taskData.blockedBy
    }
    
    const updatedTasks = [...tasks, newTask]
    
    // Update progress and stats
    dispatch(setProgressLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(setProgressLoading(false))
    
    dispatch(setStatsLoading(true))
    await new Promise(resolve => setTimeout(resolve, 400))
    dispatch(setStatsLoading(false))
    
    return updatedTasks
  }
)

const initialState = {
  tasks: [
    { id: 1, title: "Design system architecture", completed: false },
    { id: 2, title: "Set up development environment", completed: true },
    { id: 3, title: "Implement user authentication", completed: false },
    { id: 4, title: "Create dashboard UI", completed: false },
    { id: 5, title: "Add team collaboration features", completed: false }
  ],
  leaderboard: [
    { name: 'Alex', completed: 12, points: 340 },
    { name: 'Sarah', completed: 8, points: 280 },
    { name: 'You', completed: 1, points: 50 }
  ],
  loading: {
    completingTaskId: null,
    isAddingTask: false,
    isProgressLoading: false,
    isStatsLoading: false,
    isLeaderboardLoading: false
  }
}

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setProgressLoading: (state, action) => {
      state.loading.isProgressLoading = action.payload
    },
    setStatsLoading: (state, action) => {
      state.loading.isStatsLoading = action.payload
    },
    setLeaderboardLoading: (state, action) => {
      state.loading.isLeaderboardLoading = action.payload
    },
    updateLeaderboard: (state, action) => {
      const tasks = action.payload
      const userCompleted = tasks.filter(task => task.completed).length
      state.leaderboard = state.leaderboard.map(user => 
        user.name === 'You' 
          ? { ...user, completed: userCompleted, points: userCompleted * 50 }
          : user
      ).sort((a, b) => b.points - a.points)
    }
  },
  extraReducers: (builder) => {
    builder
      // Complete Task
      .addCase(completeTaskAsync.pending, (state, action) => {
        state.loading.completingTaskId = action.meta.arg
      })
      .addCase(completeTaskAsync.fulfilled, (state, action) => {
        state.tasks = action.payload
        state.loading.completingTaskId = null
      })
      .addCase(completeTaskAsync.rejected, (state) => {
        state.loading.completingTaskId = null
      })
      
      // Delete Task
      .addCase(deleteTaskAsync.pending, (state, action) => {
        state.loading.completingTaskId = action.meta.arg
      })
      .addCase(deleteTaskAsync.fulfilled, (state, action) => {
        state.tasks = action.payload
        state.loading.completingTaskId = null
      })
      .addCase(deleteTaskAsync.rejected, (state) => {
        state.loading.completingTaskId = null
      })
      
      // Add Task
      .addCase(addTaskAsync.pending, (state) => {
        state.loading.isAddingTask = true
      })
      .addCase(addTaskAsync.fulfilled, (state, action) => {
        state.tasks = action.payload
        state.loading.isAddingTask = false
      })
      .addCase(addTaskAsync.rejected, (state) => {
        state.loading.isAddingTask = false
      })
  }
})

export const { 
  setProgressLoading, 
  setStatsLoading, 
  setLeaderboardLoading, 
  updateLeaderboard 
} = taskSlice.actions

export default taskSlice.reducer

// Selectors
export const selectTasks = (state) => state.tasks.tasks
export const selectLeaderboard = (state) => state.tasks.leaderboard
export const selectLoading = (state) => state.tasks.loading
export const selectProgress = (state) => {
  const tasks = state.tasks.tasks
  const completed = tasks.filter(task => task.completed).length
  return completed / tasks.length
}
export const selectTeamStats = (state) => {
  const tasks = state.tasks.tasks
  const completed = tasks.filter(task => task.completed).length
  const highPriority = tasks.filter(task => task.priority === 'high' && !task.completed).length
  return {
    completedToday: completed,
    totalTasks: tasks.length,
    highPriorityRemaining: highPriority,
    teamProductivity: Math.round((completed / tasks.length) * 100)
  }
}