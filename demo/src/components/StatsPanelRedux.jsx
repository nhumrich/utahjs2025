import React from 'react'
import { useSelector } from 'react-redux'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { Leaderboard } from './Leaderboard'
import { selectProgress, selectTeamStats, selectLeaderboard, selectLoading } from '../store/taskSlice'

export function StatsPanelRedux() {
  const progress = useSelector(selectProgress)
  const teamStats = useSelector(selectTeamStats)
  const leaderboard = useSelector(selectLeaderboard)
  const loading = useSelector(selectLoading)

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