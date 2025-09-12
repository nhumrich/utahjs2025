import React from 'react'

const PhaseSummaryDemo = () => {
  const solutions = [
    {
      name: "Traditional (Phases 1-4)",
      color: "red",
      pros: ["Simple to understand", "No external dependencies"],
      cons: ["Prop drilling hell", "Manual coordination", "Exponential complexity", "Repeated loading states"]
    },
    {
      name: "Redux",
      color: "blue", 
      pros: ["No prop drilling", "Centralized state", "Time travel debugging", "Predictable updates"],
      cons: ["Heavy boilerplate", "Still manual coordination", "Learning curve", "Complex async logic"]
    },
    {
      name: "Context API",
      color: "purple",
      pros: ["Built into React", "No prop drilling", "Simpler than Redux"],
      cons: ["Still manual coordination", "Performance issues", "Context provider hell", "No devtools"]
    },
    {
      name: "GraphQL",
      color: "green",
      pros: ["Single request", "No over-fetching", "Strong typing", "Declarative data fetching"],
      cons: ["Complex cache management", "Full refetch after mutations", "All-or-nothing loading", "Server complexity"]
    },
    {
      name: "Event-Driven API",
      color: "orange", 
      pros: ["Minimal boilerplate", "Automatic coordination", "Surgical cache updates", "Zero coordination complexity", "Single RPC call", "Instant UI updates"],
      cons: ["Server-side event design", "Less familiar pattern", "Requires event processor setup"]
    }
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Solution Comparison</h2>
        <p className="text-gray-600">How different approaches solve the coordination complexity problem</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {solutions.map((solution) => (
          <div key={solution.name} className="bg-white rounded-lg border shadow-sm p-4">
            <h3 className={`font-semibold mb-3 text-${solution.color}-900`}>
              {solution.name}
            </h3>
            
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium text-green-700 mb-1">Pros</h4>
                <ul className="text-sm space-y-1">
                  {solution.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-600 mr-1">✅</span>
                      <span className="text-gray-700">{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-red-700 mb-1">Cons</h4>
                <ul className="text-sm space-y-1">
                  {solution.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-600 mr-1">❌</span>
                      <span className="text-gray-700">{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-lg">
        <h3 className="font-bold text-orange-900 mb-3 text-lg">The Key Insight</h3>
        <p className="text-orange-800 mb-4">
          Most solutions solve the <strong>prop drilling problem</strong> but don't address the 
          <strong> coordination complexity problem</strong>. You still need to manually orchestrate 
          loading states and cascading updates.
        </p>
        <p className="text-orange-800 font-medium">
          Event-driven APIs solve both problems by moving coordination logic to the server, 
          where it naturally belongs.
        </p>
      </div>

      <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Try Each Solution</h4>
        <p className="text-sm text-gray-700">
          Navigate through phases 1-8 to see each approach in action. Notice how coordination 
          complexity remains in phases 1-7, while the event-driven approach (phase 8) eliminates it entirely.
        </p>
      </div>
    </div>
  )
}

export default PhaseSummaryDemo