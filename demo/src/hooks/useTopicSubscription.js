import { useMutation } from '@tanstack/react-query'
import { useTopicEventProcessor } from './useTopicEventProcessor'

export const useTopicSubscription = (topicSubscriptions) => {
  const { processEvents } = useTopicEventProcessor()
  
  // Create a reusable mutation handler that only processes subscribed topics
  const createTopicMutation = (mutationFn) => {
    return useMutation({
      mutationFn,
      onSuccess: (response) => {
        // Filter events to only process subscribed topics
        const relevantEvents = response.events?.filter(event => 
          topicSubscriptions.hasOwnProperty(event.topic)
        ) || []
        
        if (relevantEvents.length > 0) {
          processEvents(relevantEvents, topicSubscriptions)
          console.log(`Processed ${relevantEvents.length} events for topics:`, 
            relevantEvents.map(e => e.topic))
        }
      }
    })
  }
  
  return { createTopicMutation }
}

// Example usage:
/*
const MyComponent = () => {
  const topicSubscriptions = {
    'tasks': ['my-tasks-query'],
    'progress': ['my-progress-query']
  }
  
  const { createTopicMutation } = useTopicSubscription(topicSubscriptions)
  
  const completeTaskMutation = createTopicMutation(eventfulAPI.completeTask)
  
  // This will only process 'tasks' and 'progress' events, 
  // ignoring 'stats', 'notifications', etc.
}
*/