import React from 'react'
import { TaskListGraphQL } from '../TaskListGraphQL'
import { StatsPanelGraphQL } from '../StatsPanelGraphQL'

const PhaseGraphQLDemo = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Task List */}
        <div className="lg:col-span-2">
          <TaskListGraphQL showDelete={true} />
        </div>

        {/* Stats Panel */}
        <StatsPanelGraphQL />
      </div>
    </div>
  )
}

export default PhaseGraphQLDemo