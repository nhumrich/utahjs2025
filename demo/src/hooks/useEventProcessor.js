import { useQueryClient } from '@tanstack/react-query'

export const useEventProcessor = () => {
  const queryClient = useQueryClient()
  
  const eventHandlers = {
    'task.completed': (event, keyPrefix) => {
      // Update the specific task in the tasks list
      queryClient.setQueryData([`${keyPrefix}-tasks`], old => {
        if (!old) return old
        return old.map(task => 
          task.id === event.taskId 
            ? { ...task, completed: true, blocked: false }
            : task
        )
      })
    },
    
    'task.deleted': (event, keyPrefix) => {
      // Remove the task from the list
      queryClient.setQueryData([`${keyPrefix}-tasks`], old => {
        if (!old) return old
        return old.filter(task => task.id !== event.taskId)
      })
    },
    
    'task.created': (event, keyPrefix) => {
      // Add the new task to the list
      queryClient.setQueryData([`${keyPrefix}-tasks`], old => {
        if (!old) return [event.task]
        return [...old, event.task]
      })
    },
    
    'task.unblocked': (event, keyPrefix) => {
      // Update the unblocked task
      queryClient.setQueryData([`${keyPrefix}-tasks`], old => {
        if (!old) return old
        return old.map(task => 
          task.id === event.taskId 
            ? { ...task, blocked: false, blockedBy: null }
            : task
        )
      })
    },
    
    'progress.updated': (event, keyPrefix) => {
      // Update progress value
      queryClient.setQueryData([`${keyPrefix}-progress`], {
        value: event.value
      })
    },
    
    'team_stats.updated': (event, keyPrefix) => {
      // Update team stats
      queryClient.setQueryData([`${keyPrefix}-stats`], event.stats)
    }
  }
  
  const processEvents = (events, keyPrefix = 'eventful') => {
    events.forEach(event => {
      const handler = eventHandlers[event.type]
      if (handler) {
        handler(event, keyPrefix)
      } else {
        console.warn(`No handler for event type: ${event.type}`, event)
      }
    })
  }
  
  return { processEvents }
}