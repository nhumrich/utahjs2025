import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { Leaderboard } from './Leaderboard'
import { eventfulAPI } from '../api/mockApi'

export function StatsPanelEventful() {
  // Each component subscribes to its own cache keys
  // Events automatically update these queries via topic-based processor
  
  // This component subscribes to progress and stats topics
  const subscribedTopics = ['progress', 'stats']
  const { data: progress, isLoading: progressLoading } = useQuery({
    queryKey: ['eventful-progress'],
    queryFn: eventfulAPI.getProgress,
    staleTime: Infinity,
    initialData: { value: 0 }
  })

  const { data: teamStats, isLoading: statsLoading } = useQuery({
    queryKey: ['eventful-stats'],
    queryFn: eventfulAPI.getTeamStats,
    staleTime: Infinity,
    initialData: {
      completedToday: 0,
      totalTasks: 0,
      highPriorityRemaining: 0,
      teamProductivity: 0
    }
  })

  // Mock leaderboard data for consistency with other demos
  const mockLeaderboard = [
    { name: 'Alice', tasksCompleted: 12, avatar: '👩‍💼' },
    { name: 'Bob', tasksCompleted: 8, avatar: '👨‍💻' },
    { name: 'Carol', tasksCompleted: 15, avatar: '👩‍🚀' }
  ]

  return (
    <div className="space-y-4">
      <div className="text-xs text-blue-600 mb-2 font-medium">
        📡 Subscribed to topics: {subscribedTopics.join(', ')}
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