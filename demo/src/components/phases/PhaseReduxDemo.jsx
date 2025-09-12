import React from 'react'
import { TaskListRedux } from '../TaskListRedux'
import { StatsPanelRedux } from '../StatsPanelRedux'

const PhaseReduxDemo = () => {
  // No state management needed here! Redux handles everything
  // No prop drilling - components connect directly to store
  // No handler passing - components dispatch actions directly

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Task List */}
        <div className="lg:col-span-2">
          <TaskListRedux showDelete={true} />
        </div>

        {/* Stats Panel */}
        <StatsPanelRedux />
      </div>
    </div>
  )
}

export default PhaseReduxDemo