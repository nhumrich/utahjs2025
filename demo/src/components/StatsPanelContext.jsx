import React from 'react'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { Leaderboard } from './Leaderboard'
import { useTaskContext } from '../context/TaskContext'

export function StatsPanelContext() {
  const { progress, teamStats, leaderboard, loading } = useTaskContext()

  return (
    <div className="space-y-4">
      <ProgressBar 
        progress={progress} 
        isLoading={loading.isProgressLoading}
      />
      
      <TeamStats 
        stats={teamStats}
        isLoading={loading.isStatsLoading}
      />
      
      <Leaderboard
        leaderboard={leaderboard}
        isLoading={loading.isLeaderboardLoading}
      />
    </div>
  )
}