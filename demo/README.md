# Eventful API Demo

This demo application showcases the difference between traditional API approaches and event-driven API responses for frontend state management.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## 🎯 Demo Overview

The application demonstrates a task management system with dependencies, showing:

### Traditional API Approach (Left Side)
- ❌ Multiple API calls for each user action
- ❌ Loading spinners everywhere
- ❌ Complex state orchestration
- ❌ Cache invalidation complexity

### Eventful API Approach (Right Side)
- ✅ Single API call per action
- ✅ Instant UI updates
- ✅ Surgical cache updates
- ✅ Declarative event processing

## 🎬 Demo Script for Presentation

1. **Start with both sides visible** - explain the setup
2. **Complete "Design system architecture"** task on both sides
3. **Point out the differences:**
   - Traditional: Multiple loading spinners, 3+ API calls
   - Eventful: Instant updates, 1 API call
4. **Show network logs** - count the requests
5. **Delete a task** - show unblocking cascade
6. **Open browser DevTools** - demonstrate network tab difference

## 🏗️ Architecture Highlights

### Event Processing Hook
```javascript
const { processEvents } = useEventProcessor()

// Traditional approach
await completeTask(id)
await Promise.all([
  refetchTasks(),
  refetchProgress(),
  refetchStats()
])

// Eventful approach
const { events } = await completeTask(id)
processEvents(events)
```

### Event Types
- `task.completed` - Task was marked complete
- `task.deleted` - Task was removed
- `task.unblocked` - Task dependency was resolved
- `progress.updated` - Team progress changed
- `team_stats.updated` - Statistics recalculated

### Mock API Design
The demo includes realistic network delays and dependency logic:
- Tasks can block other tasks
- Completing/deleting tasks triggers cascading updates
- All state changes are captured as explicit events

## 🎯 Key Teaching Points

1. **Problem Progression**: Shows how simple apps become complex
2. **Network Efficiency**: Visual comparison of API call counts
3. **User Experience**: Loading states vs instant updates
4. **Developer Experience**: Declarative vs imperative code
5. **Scalability**: How complexity grows with features

## 🛠️ Customization

To modify the demo:
- Edit `src/api/mockApi.js` for different scenarios
- Adjust delays in the API functions
- Add new event types in `useEventProcessor.js`
- Modify task dependencies for different cascades

## 📱 Responsive Design

The demo works on both desktop and mobile devices, making it suitable for live presentations on any screen size.

## 🎨 Visual Features

- Color-coded approaches (red for traditional, green for eventful)
- Real-time network activity logs
- Loading state demonstrations
- Performance comparison metrics
- Professional styling for presentations

## 🚀 Deployment

The demo is built with Vite and can be easily deployed:

```bash
npm run build
npm run preview
```

Or deploy the `dist` folder to any static hosting service.

---

**Perfect for demonstrating the power of event-driven APIs in conference talks!**