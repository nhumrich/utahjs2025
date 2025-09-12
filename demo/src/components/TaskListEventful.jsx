import React, { useState } from 'react'
import { Check, Square, Trash2, Clock } from 'lucide-react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { AddTaskForm } from './AddTaskForm'
import { eventfulAPI } from '../api/mockApi'
import { useTopicEventProcessor } from '../hooks/useTopicEventProcessor'

export function TaskListEventful({ showDelete = false }) {
  const { processEvents } = useTopicEventProcessor()
  const [operatingTaskId, setOperatingTaskId] = useState(null)

  // Each component subscribes to its own cache key
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['eventful-tasks'],
    queryFn: eventfulAPI.getTasks,
    staleTime: Infinity
  })

  // Define topic subscriptions - this component only cares about tasks
  const topicSubscriptions = {
    'tasks': ['eventful-tasks']
  }

  // RPC-style mutations that return events
  const completeTaskMutation = useMutation({
    mutationFn: eventfulAPI.completeTask,
    onSuccess: (response) => {
      // Only process events for topics we're subscribed to
      processEvents(response.events, topicSubscriptions)
    }
  })

  const deleteTaskMutation = useMutation({
    mutationFn: eventfulAPI.deleteTask,
    onSuccess: (response) => {
      processEvents(response.events, topicSubscriptions)
    }
  })

  const addTaskMutation = useMutation({
    mutationFn: eventfulAPI.createTask,
    onSuccess: (response) => {
      processEvents(response.events, topicSubscriptions)
    }
  })

  const handleCompleteTask = async (taskId) => {
    setOperatingTaskId(taskId)
    try {
      await completeTaskMutation.mutateAsync(taskId)
    } finally {
      setOperatingTaskId(null)
    }
  }

  const handleDeleteTask = async (taskId) => {
    setOperatingTaskId(taskId)
    try {
      await deleteTaskMutation.mutateAsync(taskId)
    } finally {
      setOperatingTaskId(null)
    }
  }

  const handleAddTask = async (taskData) => {
    await addTaskMutation.mutateAsync(taskData)
  }

  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-center p-8">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="text-xs text-blue-600 mb-2 font-medium">
        📡 Subscribed to topics: {Object.keys(topicSubscriptions).join(', ')}
      </div>
      {tasks.map(task => (
        <div
          key={task.id}
          className={`flex items-center space-x-3 p-3 rounded-lg border transition-all ${
            task.completed 
              ? 'bg-green-50 border-green-200' 
              : task.blocked
              ? 'bg-yellow-50 border-yellow-200'
              : 'bg-white border-gray-200 hover:border-gray-300'
          }`}
        >
          <button
            onClick={() => handleCompleteTask(task.id)}
            disabled={task.blocked || operatingTaskId === task.id}
            className={`flex items-center justify-center w-5 h-5 rounded border-2 transition-colors ${
              operatingTaskId === task.id
                ? 'opacity-50 cursor-not-allowed'
                : task.completed
                ? 'bg-green-600 border-green-600 text-white'
                : task.blocked
                ? 'border-yellow-500 cursor-not-allowed'
                : 'border-gray-300 hover:border-green-500'
            }`}
          >
            {task.completed ? (
              <Check size={12} />
            ) : task.blocked ? (
              <Clock size={12} className="text-yellow-600" />
            ) : (
              <Square size={12} className="opacity-0" />
            )}
          </button>
          
          <span
            className={`flex-1 text-sm transition-all ${
              task.completed 
                ? 'text-green-700 line-through' 
                : task.blocked
                ? 'text-yellow-700'
                : 'text-gray-900'
            }`}
          >
            {task.title}
            {task.blocked && (
              <span className="text-xs text-yellow-600 ml-2">
                (blocked by task #{task.blockedBy})
              </span>
            )}
          </span>

          {showDelete && (
            <button
              onClick={() => handleDeleteTask(task.id)}
              disabled={operatingTaskId === task.id}
              className={`flex items-center justify-center w-5 h-5 rounded transition-colors ${
                operatingTaskId === task.id
                  ? 'opacity-50 cursor-not-allowed'
                  : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
              }`}
              title="Delete task"
            >
              <Trash2 size={12} />
            </button>
          )}
          
          {operatingTaskId === task.id && (completeTaskMutation.isPending || deleteTaskMutation.isPending) && (
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          )}
        </div>
      ))}
      
      <div className="mt-4">
        <AddTaskForm 
          onAddTask={handleAddTask}
          isSubmitting={addTaskMutation.isPending}
          availableTasks={tasks}
        />
      </div>
    </div>
  )
}