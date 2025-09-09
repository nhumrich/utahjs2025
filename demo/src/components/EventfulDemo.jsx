import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { eventfulAPI } from '../api/mockApi'
import { TaskList } from './TaskList'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { NetworkLog } from './NetworkLog'
import { useEventProcessor } from '../hooks/useEventProcessor'

export function EventfulDemo() {
  const queryClient = useQueryClient()
  const { processEvents } = useEventProcessor()
  const [isCompleting, setIsCompleting] = useState(null)

  // Same queries as traditional, but with different keys
  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ['eventful-tasks'],
    queryFn: eventfulAPI.getTasks,
    staleTime: Infinity // Events keep us fresh!
  })

  const { data: progress, isLoading: progressLoading } = useQuery({
    queryKey: ['eventful-progress'],
    queryFn: eventfulAPI.getProgress,
    staleTime: Infinity
  })

  const { data: teamStats, isLoading: statsLoading } = useQuery({
    queryKey: ['eventful-stats'],
    queryFn: eventfulAPI.getTeamStats,
    staleTime: Infinity
  })

  // Eventful approach: process events to update cache surgically
  const completeTaskMutation = useMutation({
    mutationFn: eventfulAPI.completeTask,
    onMutate: (taskId) => {
      setIsCompleting(taskId)
    },
    onSuccess: (response) => {
      // Process events to update cache surgically
      processEvents(response.events, 'eventful')
      setIsCompleting(null)
    },
    onError: () => {
      setIsCompleting(null)
    }
  })

  const deleteTaskMutation = useMutation({
    mutationFn: eventfulAPI.deleteTask,
    onSuccess: (response) => {
      // Process events - no manual refetching needed!
      processEvents(response.events, 'eventful')
    }
  })

  const createTaskMutation = useMutation({
    mutationFn: eventfulAPI.createTask,
    onSuccess: (response) => {
      // Process events to update cache surgically
      processEvents(response.events, 'eventful')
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
    eventfulAPI.clearNetworkLog()
    queryClient.invalidateQueries() // Force re-render to show cleared log
  }

  return (
    <div className="demo-section eventful">
      <h2>⚡ Eventful API</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '1.5rem' }}>
        One action, one API call, targeted updates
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
        logs={eventfulAPI.getNetworkLog()}
        onClear={clearLog}
        title="Network Activity (Eventful)"
      />

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <div style={{ 
          background: '#e6f7e6', 
          padding: '1rem', 
          borderRadius: '8px',
          border: '2px solid #27ae60'
        }}>
          <strong style={{ color: '#27ae60' }}>
            API Calls Made: {eventfulAPI.getRequestCount()}
          </strong>
        </div>
      </div>
    </div>
  )
}