import React from 'react'
import { ProgressBar } from './ProgressBar'
import { TeamStats } from './TeamStats'
import { Leaderboard } from './Leaderboard'

export function StatsPanel({ 
  tasks,
  leaderboard,
  isProgressLoading,
  isStatsLoading,
  isLeaderboardLoading 
}) {
  const calculateProgress = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    return completed / taskList.length
  }

  const calculateTeamStats = (taskList) => {
    const completed = taskList.filter(task => task.completed).length
    const highPriority = taskList.filter(task => task.priority === 'high' && !task.completed).length
    return {
      completedToday: completed,
      totalTasks: taskList.length,
      highPriorityRemaining: highPriority,
      teamProductivity: Math.round((completed / taskList.length) * 100)
    }
  }

  return (
    <div className="space-y-4">
      <ProgressBar 
        progress={calculateProgress(tasks)} 
        isLoading={isProgressLoading}
      />
      
      <TeamStats 
        stats={calculateTeamStats(tasks)}
        isLoading={isStatsLoading}
      />
      
      <Leaderboard
        leaderboard={leaderboard}
        isLoading={isLeaderboardLoading}
      />
    </div>
  )
}