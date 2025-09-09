import React from 'react'
import { CheckCircle, Circle, Trash2, Clock } from 'lucide-react'
import { AddTaskForm } from './AddTaskForm'

export function TaskList({ 
  tasks, 
  onCompleteTask, 
  onDeleteTask, 
  onAddTask,
  completingTaskId, 
  isLoading,
  isAddingTask = false 
}) {
  if (isLoading) {
    return (
      <div className="task-list">
        <h3>Tasks</h3>
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="task-list">
      <h3>Tasks</h3>
      {tasks.map(task => (
        <div 
          key={task.id} 
          className={`task-item ${task.completed ? 'completed' : ''} ${task.blocked ? 'blocked' : ''}`}
        >
          <button
            className="task-checkbox"
            onClick={() => onCompleteTask(task.id)}
            disabled={task.completed || task.blocked || completingTaskId === task.id}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: task.completed || task.blocked ? 'not-allowed' : 'pointer',
              opacity: completingTaskId === task.id ? 0.5 : 1
            }}
          >
            {task.completed ? (
              <CheckCircle size={20} color="#27ae60" />
            ) : task.blocked ? (
              <Clock size={20} color="#f39c12" />
            ) : (
              <Circle size={20} color="#6c757d" />
            )}
          </button>
          
          <span className="task-title">
            {task.title}
            {task.blocked && (
              <span className="task-dependency">
                (blocked by task #{task.blockedBy})
              </span>
            )}
          </span>
          
          <button
            onClick={() => onDeleteTask(task.id)}
            disabled={completingTaskId === task.id}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#e74c3c',
              opacity: completingTaskId === task.id ? 0.5 : 1
            }}
          >
            <Trash2 size={16} />
          </button>
          
          {completingTaskId === task.id && (
            <div style={{ marginLeft: '1rem' }}>
              <div className="loading-spinner" style={{ width: '16px', height: '16px' }}></div>
            </div>
          )}
        </div>
      ))}
      
      {onAddTask && (
        <div style={{ marginTop: '1rem' }}>
          <AddTaskForm 
            onAddTask={onAddTask}
            isSubmitting={isAddingTask}
            availableTasks={tasks}
          />
        </div>
      )}
    </div>
  )
}