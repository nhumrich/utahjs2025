import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { traditionalAPI } from '../api/mockApi'
import { TaskList } from './TaskList'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { NetworkLog } from './NetworkLog'
import { RefreshCw } from 'lucide-react'

export function TraditionalDemo() {
  const queryClient = useQueryClient()
  const [isCompleting, setIsCompleting] = useState(null)

  // Individual queries for each piece of data
  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ['traditional-tasks'],
    queryFn: traditionalAPI.getTasks
  })

  const { data: progress, isLoading: progressLoading } = useQuery({
    queryKey: ['traditional-progress'],
    queryFn: traditionalAPI.getProgress
  })

  const { data: teamStats, isLoading: statsLoading } = useQuery({
    queryKey: ['traditional-stats'],
    queryFn: traditionalAPI.getTeamStats
  })

  // Traditional approach: complete task then refetch everything
  const completeTaskMutation = useMutation({
    mutationFn: traditionalAPI.completeTask,
    onMutate: (taskId) => {
      setIsCompleting(taskId)
    },
    onSuccess: async () => {
      // The traditional approach: refetch all related data
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['traditional-tasks'] }),
        queryClient.invalidateQueries({ queryKey: ['traditional-progress'] }),
        queryClient.invalidateQueries({ queryKey: ['traditional-stats'] })
      ])
      setIsCompleting(null)
    },
    onError: () => {
      setIsCompleting(null)
    }
  })

  const deleteTaskMutation = useMutation({
    mutationFn: traditionalAPI.deleteTask,
    onSuccess: async () => {
      // Refetch everything again
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['traditional-tasks'] }),
        queryClient.invalidateQueries({ queryKey: ['traditional-progress'] }),
        queryClient.invalidateQueries({ queryKey: ['traditional-stats'] })
      ])
    }
  })

  const createTaskMutation = useMutation({
    mutationFn: traditionalAPI.createTask,
    onSuccess: async () => {
      // Traditional approach: refetch all related data
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['traditional-tasks'] }),
        queryClient.invalidateQueries({ queryKey: ['traditional-progress'] }),
        queryClient.invalidateQueries({ queryKey: ['traditional-stats'] })
      ])
    }
  })

  const handleCompleteTask = (taskId) => {
    completeTaskMutation.mutate(taskId)
  }

  const handleDeleteTask = (taskId) => {
    deleteTaskMutation.mutate(taskId)
  }

  const handleAddTask = (taskData) => {
    createTaskMutation.mutate(taskData)
  }

  const clearLog = () => {
    traditionalAPI.clearNetworkLog()
    queryClient.invalidateQueries() // Force re-render to show cleared log
  }

  return (
    <div className="demo-section traditional">
      <h2>🔄 Traditional API</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '1.5rem' }}>
        Every action triggers multiple API calls
      </p>

      <div style={{ position: 'relative' }}>
        <TaskList 
          tasks={tasks || []}
          onCompleteTask={handleCompleteTask}
          onDeleteTask={handleDeleteTask}
          onAddTask={handleAddTask}
          completingTaskId={isCompleting}
          isLoading={tasksLoading}
          isAddingTask={createTaskMutation.isPending}
        />
        
        <ProgressBar 
          progress={progress?.value || 0}
          isLoading={progressLoading}
        />
        
        <TeamStats 
          stats={teamStats || {}}
          isLoading={statsLoading}
        />
      </div>

      <NetworkLog 
        logs={traditionalAPI.getNetworkLog()}
        onClear={clearLog}
        title="Network Activity (Traditional)"
      />

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <div style={{ 
          background: '#ffe6e6', 
          padding: '1rem', 
          borderRadius: '8px',
          border: '2px solid #e74c3c'
        }}>
          <strong style={{ color: '#e74c3c' }}>
            API Calls Made: {traditionalAPI.getRequestCount()}
          </strong>
        </div>
      </div>
    </div>
  )
}