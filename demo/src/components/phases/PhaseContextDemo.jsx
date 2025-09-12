import React from 'react'
import { TaskProvider } from '../../context/TaskContext'
import { TaskListContext } from '../TaskListContext'
import { StatsPanelContext } from '../StatsPanelContext'

const PhaseContextDemo = () => {
  return (
    <TaskProvider>
      <div className="max-w-5xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Task List */}
          <div className="lg:col-span-2">
            <TaskListContext showDelete={true} />
          </div>

          {/* Stats Panel */}
          <StatsPanelContext />
        </div>
      </div>
    </TaskProvider>
  )
}

export default PhaseContextDemo