import React from 'react'
import { TrendingUp } from 'lucide-react'

export function ProgressBar({ progress, isLoading }) {
  return (
    <div className="bg-white p-4 rounded-lg border relative">
      <h5 className="font-medium mb-2 flex items-center text-sm">
        <TrendingUp className="mr-2" size={16} />
        Progress
      </h5>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <div className="text-lg font-semibold text-gray-900">
        {Math.round(progress * 100)}%
      </div>
      
      {isLoading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}