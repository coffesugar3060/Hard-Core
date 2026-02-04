# Beat Your Balls - Daily Challenge Roulette

## Overview
A modern web application for self-challenge enthusiasts. Users spin a roulette wheel to receive random daily tasks with various categories and intensity levels. Features include task completion tracking, history, statistics, and a timer for timed tasks.

## Recent Changes
- **Feb 4, 2026**: Bonus modifiers for daily tasks
  - Balls tied toggle: +2 to rating
  - Balls shaved toggle: +3 to rating
  - Clothing status: Dressed (0), Pants only (+1), Fully naked (+2)
  - Bonuses shown before rating, add to final score
- **Feb 4, 2026**: Marathon challenges
  - Two marathon types:
    - "Beat Until You Can't" (endurance) - No cumming allowed
    - "Beat Until You Cum" (finish) - Must cum hands-free to complete
  - Stopwatch for timing
  - Self-counted hits with input after stopping
  - Tied balls bonus (+2 points, reduced penalty)
  - Honesty questionnaire with penalty system
  - Leaderboards for each marathon type
  - Marathon history saved and displayed on History page
- **Feb 4, 2026**: Post-task questionnaire and hit counter
  - Added 3-question post-task questionnaire:
    - Q1: "Did you touch/masturbate?" → Yes = 1 penalty task
    - Q2: "Did you cum?" → Yes = 2 penalty tasks
    - Q3: "Are your balls red?" → Yes = session done, No = continue
  - Hit counter for striking tasks (punching, slapping, flicking)
  - Penalty task system with enforced completion (no skip)
  - Session completion flow with restart option
- **Feb 4, 2026**: Initial MVP implementation
  - Animated roulette wheel with 7 task categories
  - Task cards with timers, ratings, and completion tracking
  - History page with completed tasks
  - Statistics dashboard (streaks, total completed, favorite category)
  - Dark/light theme toggle
  - Fixed timer pause/resume/reset logic using proper React hooks

## Architecture

### Frontend (client/)
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack React Query
- **Styling**: Tailwind CSS with custom dark theme
- **Animations**: Framer Motion

### Backend (server/)
- **Framework**: Express.js
- **Storage**: In-memory storage (MemStorage)
- **API Endpoints**:
  - `GET /api/tasks` - Get all available tasks
  - `GET /api/stats` - Get user statistics
  - `GET /api/history` - Get completed tasks history
  - `POST /api/history` - Add completed task with rating
  - `GET /api/marathon/history` - Get marathon history
  - `POST /api/marathon` - Save marathon result
  - `GET /api/marathon/leaderboard/:type` - Get marathon leaderboard

### Shared (shared/)
- TypeScript types and Zod schemas for type safety

## Key Components

### Roulette Wheel
- 7 categories: Punching, Slapping, Squeezing, Binding, Stretching, Flicking, Kneeling
- Smooth CSS animation with cubic bezier easing
- Category-based color segments

### Task Card
- Displays task details (title, description, category, intensity)
- Timer functionality for timed tasks with pause/resume
- 5-star rating system on completion
- Skip option available

### Statistics
- Total tasks completed
- Current streak (consecutive days active)
- Longest streak record
- Favorite category

## Task Intensities
- Easy (Green)
- Medium (Yellow)
- Hard (Orange)
- Extreme (Red)

## User Preferences
- Default theme: Dark mode
- Theme preference persisted in localStorage

## Development

### Running the App
```bash
npm run dev
```

### Port
- Server runs on port 5000

### Key Files
- `client/src/pages/home.tsx` - Main page with roulette
- `client/src/pages/history.tsx` - History and stats page
- `client/src/components/roulette-wheel.tsx` - Animated wheel component
- `client/src/components/task-card.tsx` - Task display with timer
- `server/routes.ts` - API endpoints
- `server/storage.ts` - In-memory storage implementation
