import React, { useState } from 'react'
import { Check, Square, Trash2, Clock } from 'lucide-react'
import { AddTaskForm } from './AddTaskForm'
import { useQuery, useMutation } from '../graphql/mockGraphQLClient'

export function TaskListGraphQL({ showDelete = false }) {
  const { data, loading: queryLoading } = useQuery('getDashboardData')
  const [completeTask, { loading: completeLoading }] = useMutation('completeTask')
  const [deleteTask, { loading: deleteLoading }] = useMutation('deleteTask')
  const [addTask, { loading: addLoading }] = useMutation('addTask')
  
  const [operatingTaskId, setOperatingTaskId] = useState(null)

  const handleCompleteTask = async (taskId) => {
    setOperatingTaskId(taskId)
    try {
      await completeTask(taskId)
      // GraphQL automatically refetches and updates all components
    } finally {
      setOperatingTaskId(null)
    }
  }

  const handleDeleteTask = async (taskId) => {
    setOperatingTaskId(taskId)
    try {
      await deleteTask(taskId)
    } finally {
      setOperatingTaskId(null)
    }
  }

  const handleAddTask = async (taskData) => {
    await addTask(taskData)
  }

  if (queryLoading || !data) {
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
      {data.tasks.map(task => (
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
          
          {operatingTaskId === task.id && (completeLoading || deleteLoading) && (
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          )}
        </div>
      ))}
      
      <div className="mt-4">
        <AddTaskForm 
          onAddTask={handleAddTask}
          isSubmitting={addLoading}
          availableTasks={data.tasks}
        />
      </div>
    </div>
  )
}