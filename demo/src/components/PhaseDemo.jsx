import React, { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Play, RotateCcw } from 'lucide-react'
import Phase1Demo from './phases/Phase1Demo'
import Phase2Demo from './phases/Phase2Demo'
import Phase3Demo from './phases/Phase3Demo'
import Phase4Demo from './phases/Phase4Demo'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
})

const PhaseDemo = () => {
  const [currentPhase, setCurrentPhase] = useState(1)
  const [key, setKey] = useState(0) // For resetting demos

  const phases = [
    { id: 1, title: "Simple Tasks"},
    { id: 2, title: "Adding Progress"},
    { id: 3, title: "Delete Operations"},
    { id: 4, title: "Team Features"}
  ]

  const resetDemo = () => {
    setKey(prev => prev + 1)
    queryClient.clear()
  }

  const renderCurrentPhase = () => {
    switch(currentPhase) {
      case 1:
        return <Phase1Demo key={key} />
      case 2:
        return <Phase2Demo key={key} />
      case 3:
        return <Phase3Demo key={key} />
      case 4:
        return <Phase4Demo key={key} />
      default:
        return <Phase1Demo key={key} />
    }
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
          </div>

          {/* Phase Selector */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg shadow-sm border p-2">
              <div className="flex space-x-2">
                {phases.map((phase) => (
                  <button
                    key={phase.id}
                    onClick={() => setCurrentPhase(phase.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPhase === phase.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {phase.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Current Phase Info */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              {phases.find(p => p.id === currentPhase)?.title}
            </h2>
            <p className="text-gray-600 mt-1">
              {phases.find(p => p.id === currentPhase)?.description}
            </p>
          </div>

          {/* Demo Content */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            {renderCurrentPhase()}
          </div>
        </div>
      </div>
    </QueryClientProvider>
  )
}

export default PhaseDemo