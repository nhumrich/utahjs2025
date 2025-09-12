import React from 'react'
import { Award } from 'lucide-react'

export function Leaderboard({ leaderboard, isLoading }) {
  return (
    <div className="bg-white p-4 rounded-lg border relative">
      <h5 className="font-medium mb-3 flex items-center text-sm">
        <Award className="mr-2" size={16} />
        Leaderboard
      </h5>
      <div className="space-y-2">
        {leaderboard.map((user, index) => (
          <div key={user.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                index === 0 ? 'bg-yellow-100 text-yellow-800' :
                index === 1 ? 'bg-gray-100 text-gray-800' :
                'bg-orange-100 text-orange-800'
              }`}>
                {index + 1}
              </span>
              <span className={user.name === 'You' ? 'font-medium' : ''}>{user.name}</span>
            </div>
            <div className="text-right">
              <div className="font-medium">{user.points} pts</div>
              <div className="text-xs text-gray-500">{user.completed} tasks</div>
            </div>
          </div>
        ))}
      </div>
      
      {isLoading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}