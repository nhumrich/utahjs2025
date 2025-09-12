import React from 'react'
import { TaskListEventful } from '../TaskListEventful'
import { StatsPanelEventful } from '../StatsPanelEventful'

const PhaseEventfulDemo = () => {
  return (
    <div className="max-w-5xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Task List */}
        <div className="lg:col-span-2">
          <TaskListEventful showDelete={true} />
        </div>

        {/* Stats Panel */}
        <StatsPanelEventful />
      </div>
    </div>
  )
}

export default PhaseEventfulDemo