import React, { useState } from 'react'
import { TaskList } from '../TaskList'
import { ProgressBar } from '../ProgressBar'

const Phase2Demo = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design system architecture", completed: false },
    { id: 2, title: "Set up development environment", completed: true },
    { id: 3, title: "Implement user authentication", completed: false },
    { id: 4, title: "Create dashboard UI", completed: false },
    { id: 5, title: "Add team collaboration features", completed: false },
    { id: 6, title: "Write documentation", completed: false }
  ])

  const [completingTaskId, setCompletingTaskId] = useState(null)
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [isProgressLoading, setIsProgressLoading] = useState(false)

  const calculateProgress = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    return completed / taskList.length
  }

  const completeTask = async (taskId) => {
    setCompletingTaskId(taskId)
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    )
    setTasks(updatedTasks)
    setCompletingTaskId(null)
    
    // Update progress bar with delay
    setIsProgressLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsProgressLoading(false)
  }

  const addTask = async (taskData) => {
    setIsAddingTask(true)
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const newTask = {
      id: Math.max(...tasks.map(t => t.id)) + 1,
      title: taskData.title,
      completed: false,
      priority: taskData.priority,
      blocked: taskData.blockedBy ? true : false,
      blockedBy: taskData.blockedBy
    }
    
    const updatedTasks = [...tasks, newTask]
    setTasks(updatedTasks)
    setIsAddingTask(false)
    
    // Update progress bar with delay
    setIsProgressLoading(true)
    await new Promise(resolve => setTimeout(resolve, 400))
    setIsProgressLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <ProgressBar 
          progress={calculateProgress(tasks)} 
          isLoading={isProgressLoading}
        />
      </div>

      <TaskList
        tasks={tasks}
        onCompleteTask={completeTask}
        onDeleteTask={null} // No delete in Phase 2
        onAddTask={addTask}
        completingTaskId={completingTaskId}
        isAddingTask={isAddingTask}
      />
    </div>
  )
}

export default Phase2Demo