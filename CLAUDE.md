# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains materials for "The Eventful API" - a 20-minute UtahJS 2025 conference talk about rethinking frontend state management using event-driven API responses. The project consists of:

1. **Presentation slides** (`index.html`) - A Remark.js-based slideshow
2. **Interactive demo** (`demo/`) - A React application showcasing traditional vs event-driven API patterns

## Architecture

### Presentation Structure
- **Main slides**: `index.html` - Self-contained HTML file with embedded CSS/JS using Remark.js
- **Speaker notes**: Embedded in slides, accessible via presenter mode (press 'P')
- **Navigation**: Arrow keys, space bar, or 'C' for clone window

### Demo Application Architecture
The demo (`demo/`) illustrates the difference between traditional API approaches and event-driven responses:

**Key Components:**
- `ComparisonSection.jsx` - Side-by-side traditional vs eventful implementations
- `TraditionalDemo.jsx` - Shows cascade of API calls and loading spinners
- `EventfulDemo.jsx` - Shows instant updates via event processing
- `useEventProcessor.js` - Core hook for declarative event handling

**API Layer (`src/api/mockApi.js`):**
- `traditionalAPI` - Simulates typical REST endpoints with separate calls
- `eventfulAPI` - Returns events describing all state changes from a single action
- Mock data includes task dependencies that create cascading updates

**Event System:**
Events follow the pattern `{type: "entity.action", ...data}`:
- `task.completed` - Task marked complete
- `task.deleted` - Task removed
- `task.unblocked` - Task dependency resolved
- `progress.updated` - Progress bar value changed
- `team_stats.updated` - Statistics recalculated

## Common Development Tasks

### Running the Presentation
```bash
# Open index.html directly in browser
open index.html
```

### Demo Development
```bash
cd demo
npm install
npm run dev    # Start development server on http://localhost:3000
npm run build  # Build for production
npm run preview # Preview production build
```

### Key Demo Features
- **Reset functionality**: `resetDemoData()` restores initial state
- **Network logging**: All API calls logged with timestamps for comparison
- **Realistic delays**: API calls include simulated network latency
- **Task dependencies**: Complex cascading updates when blocking tasks complete

## Event Processing Pattern

The core pattern demonstrated is surgical cache updates via events:

```javascript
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

Each event type maps to specific cache mutations using TanStack Query's `setQueryData`.

## Dependencies

- **React 18** with modern hooks
- **TanStack Query** for cache management and event processing
- **Vite** for fast development and building
- **Lucide React** for consistent iconography
- **Remark.js** for presentation slides

## Demo Script for Presentations

1. Complete "Design system architecture" task on both sides
2. Point out differences: multiple spinners vs instant updates
3. Show network logs: count API requests (1 vs 5+)
4. Delete a task to show unblocking cascade
5. Open browser DevTools to demonstrate network efficiency