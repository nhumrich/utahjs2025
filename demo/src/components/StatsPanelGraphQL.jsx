import React from 'react'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { Leaderboard } from './Leaderboard'
import { useQuery } from '../graphql/mockGraphQLClient'

export function StatsPanelGraphQL() {
  const { data, loading } = useQuery('getDashboardData')

  if (loading || !data) {
    return (
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg border">
          <div className="flex items-center justify-center p-8">
            <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <ProgressBar 
        progress={data.progress} 
        isLoading={false} // GraphQL handles loading at query level
      />
      
      <TeamStats 
        stats={data.teamStats}
        isLoading={false}
      />
      
      <Leaderboard
        leaderboard={data.leaderboard}
        isLoading={false}
      />
    </div>
  )
}