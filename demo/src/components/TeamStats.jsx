import React from 'react'
import { Users } from 'lucide-react'

export function TeamStats({ stats, isLoading }) {
  const {
    completedToday = 0,
    totalTasks = 0,
    highPriorityRemaining = 0,
    teamProductivity = 0,
    averageTime = '2.5 hrs'
  } = stats

  return (
    <div className="bg-white p-4 rounded-lg border relative">
      <h5 className="font-medium mb-3 flex items-center text-sm">
        <Users className="mr-2" size={16} />
        Team Stats
      </h5>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Completed Today:</span>
          <span className="font-medium">{completedToday}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Total Tasks:</span>
          <span className="font-medium">{totalTasks}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">High Priority:</span>
          <span className="font-medium">{highPriorityRemaining}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Productivity:</span>
          <span className="font-medium">{teamProductivity}%</span>
        </div>
        {averageTime && (
          <div className="flex justify-between">
            <span className="text-gray-600">Avg Time:</span>
            <span className="font-medium">{averageTime}</span>
          </div>
        )}
      </div>
      
      {isLoading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}