import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Check, Square, Trash2, Clock } from 'lucide-react'
import { AddTaskForm } from './AddTaskForm'
import { selectTasks, selectLoading, completeTaskAsync, deleteTaskAsync, addTaskAsync } from '../store/taskSlice'

export function TaskListRedux({ showDelete = false }) {
  const dispatch = useDispatch()
  const tasks = useSelector(selectTasks)
  const loading = useSelector(selectLoading)

  const handleCompleteTask = (taskId) => {
    dispatch(completeTaskAsync(taskId))
  }

  const handleDeleteTask = (taskId) => {
    dispatch(deleteTaskAsync(taskId))
  }

  const handleAddTask = (taskData) => {
    dispatch(addTaskAsync(taskData))
  }

  if (loading.isTasksLoading) {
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
            disabled={task.blocked || loading.completingTaskId === task.id}
            className={`flex items-center justify-center w-5 h-5 rounded border-2 transition-colors ${
              loading.completingTaskId === task.id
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
              disabled={loading.completingTaskId === task.id}
              className={`flex items-center justify-center w-5 h-5 rounded transition-colors ${
                loading.completingTaskId === task.id
                  ? 'opacity-50 cursor-not-allowed'
                  : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
              }`}
              title="Delete task"
            >
              <Trash2 size={12} />
            </button>
          )}
          
          {loading.completingTaskId === task.id && (
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          )}
        </div>
      ))}
      
      <div className="mt-4">
        <AddTaskForm 
          onAddTask={handleAddTask}
          isSubmitting={loading.isAddingTask}
          availableTasks={tasks}
        />
      </div>
    </div>
  )
}