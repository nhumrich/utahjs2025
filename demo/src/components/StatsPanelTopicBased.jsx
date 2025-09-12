import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { Leaderboard } from './Leaderboard'
import { eventfulAPI } from '../api/mockApi'

export function StatsPanelTopicBased() {
  // Each component subscribes to its own data
  const { data: progress, isLoading: progressLoading } = useQuery({
    queryKey: ['topic-progress'],
    queryFn: eventfulAPI.getProgress,
    staleTime: Infinity,
    initialData: { value: 0 }
  })

  const { data: teamStats, isLoading: statsLoading } = useQuery({
    queryKey: ['topic-stats'],
    queryFn: eventfulAPI.getTeamStats,
    staleTime: Infinity,
    initialData: {
      completedToday: 0,
      totalTasks: 0,
      highPriorityRemaining: 0,
      teamProductivity: 0
    }
  })

  // Mock leaderboard data
  const mockLeaderboard = [
    { name: 'Alice', tasksCompleted: 12, avatar: '👩‍💼' },
    { name: 'Bob', tasksCompleted: 8, avatar: '👨‍💻' },
    { name: 'Carol', tasksCompleted: 15, avatar: '👩‍🚀' }
  ]

  return (
    <div className="space-y-4">
      <div className="text-xs text-gray-500 mb-2">
        📡 Subscribed to topics: progress, stats
      </div>
      
      <ProgressBar 
        progress={progress?.value || 0} 
        isLoading={progressLoading}
      />
      
      <TeamStats 
        stats={teamStats}
        isLoading={statsLoading}
      />
      
      <Leaderboard
        leaderboard={mockLeaderboard}
        isLoading={false}
      />
    </div>
  )
}