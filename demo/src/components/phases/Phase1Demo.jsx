import React, { useState } from 'react'
import { TaskList } from '../TaskList'

const Phase1Demo = () => {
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

  const completeTask = async (taskId) => {
    setCompletingTaskId(taskId)
    await new Promise(resolve => setTimeout(resolve, 800))
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId 
          ? { ...task, completed: !task.completed }
          : task
      )
    )
    setCompletingTaskId(null)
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
    
    setTasks(prevTasks => [...prevTasks, newTask])
    setIsAddingTask(false)
  }

  // Phase 1 doesn't have delete functionality
  const deleteTask = () => {
    // No-op for Phase 1
  }

  return (
    <div className="max-w-2xl mx-auto">
      <TaskList
        tasks={tasks}
        onCompleteTask={completeTask}
        onDeleteTask={null} // No delete in Phase 1
        onAddTask={addTask}
        completingTaskId={completingTaskId}
        isAddingTask={isAddingTask}
      />
    </div>
  )
}

export default Phase1Demo