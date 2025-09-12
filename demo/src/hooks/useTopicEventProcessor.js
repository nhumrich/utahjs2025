import { useQueryClient } from '@tanstack/react-query'

export const useTopicEventProcessor = () => {
  const queryClient = useQueryClient()
  
  // Topic-specific handlers
  const topicHandlers = {
    'tasks': {
      'task.completed': (event, queryKey) => {
        queryClient.setQueryData(queryKey, old => {
          if (!old) return old
          return old.map(task => 
            task.id === event.taskId 
              ? { ...task, completed: true, blocked: false }
              : task
          )
        })
      },
      'task.deleted': (event, queryKey) => {
        queryClient.setQueryData(queryKey, old => {
          if (!old) return old
          return old.filter(task => task.id !== event.taskId)
        })
      },
      'task.created': (event, queryKey) => {
        queryClient.setQueryData(queryKey, old => {
          if (!old) return [event.task]
          return [...old, event.task]
        })
      },
      'task.unblocked': (event, queryKey) => {
        queryClient.setQueryData(queryKey, old => {
          if (!old) return old
          return old.map(task => 
            task.id === event.taskId 
              ? { ...task, blocked: false, blockedBy: null }
              : task
          )
        })
      }
    },
    
    'progress': {
      'progress.updated': (event, queryKey) => {
        queryClient.setQueryData(queryKey, {
          value: event.value
        })
      }
    },
    
    'stats': {
      'team_stats.updated': (event, queryKey) => {
        queryClient.setQueryData(queryKey, event.stats)
      }
    }
  }
  
  const processEvents = (events, subscribedTopics = {}) => {
    events.forEach(event => {
      const { topic, type } = event
      
      // Check if we have a subscription for this topic
      const queryKey = subscribedTopics[topic]
      if (!queryKey) {
        console.log(`No subscription for topic: ${topic}`)
        return
      }
      
      // Get the handler for this topic and event type
      const topicHandler = topicHandlers[topic]
      if (!topicHandler) {
        console.warn(`No handlers for topic: ${topic}`)
        return
      }
      
      const eventHandler = topicHandler[type]
      if (!eventHandler) {
        console.warn(`No handler for event type: ${type} in topic: ${topic}`)
        return
      }
      
      // Process the event with the specific query key
      eventHandler(event, queryKey)
      console.log(`Processed ${type} for topic ${topic}`)
    })
  }
  
  return { processEvents }
}