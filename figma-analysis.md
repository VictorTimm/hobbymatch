# Figma Analysis

## Routes

### Main Routes
- `/` or `/dashboard` - Main dashboard page (default route)
- `/events` - Events listing page
- `/communities` - Communities page
- `/leaderboards` - Leaderboards page
- `/company-challenge` - Company challenge details page
- `/profile` - User profile page
- `/settings` - Settings page

### Dynamic Routes (for future expansion)
- `/events/[id]` - Individual event detail page
- `/communities/[id]` - Individual community page

## Components

### Layout Components

#### `Sidebar`
- **Props:** `activeRoute?: string`
- **Interactivity:** 
  - Clickable navigation links (Dashboard, Events, Communities, etc.)
  - Active state highlighting (gray background)
  - Logout button (red text, clickable)
- **State:** `useState` for active route tracking

#### `Header`
- **Props:** `userName?: string`
- **Interactivity:**
  - "Create Event" button (black, opens modal/dialog)
  - Notification bell (clickable, shows notification count)
  - User icon (clickable, dropdown menu)
- **State:** `useState` for notification count, modal open/close

### Dashboard Components

#### `GreetingSection`
- **Props:** `userName: string`
- **Interactivity:** None (static display)

#### `TodaysActivities`
- **Props:** `activities: Activity[]`
- **Interactivity:**
  - "Join" button (clickable, changes to "Joined" state)
  - Card clickable (navigate to event detail)
- **State:** `useState` for join status per activity

#### `ThisWeek`
- **Props:** `events: Event[]`
- **Interactivity:**
  - Card clickable (navigate to event detail)
- **State:** None (read-only)

#### `ActivityFeed`
- **Props:** `activities: FeedActivity[]`
- **Interactivity:** None (read-only list)
- **Note:** Scrollable if many items

#### `SuggestedMatches`
- **Props:** `matches: Match[]`
- **Interactivity:**
  - "Connect" button (clickable, changes state)
- **State:** `useState` for connection status

#### `Recommendations`
- **Props:** `recommendations: Recommendation[]`
- **Interactivity:** Clickable items (navigate to relevant pages)

#### `CompanyChallenge`
- **Props:** `challenge: Challenge`
- **Interactivity:**
  - "View Details" button (navigate to `/company-challenge`)
  - Progress bar (visual only)

#### `YourProgress`
- **Props:** `progress: Progress`
- **Interactivity:** None (display only)

### Reusable UI Components

#### `Button`
- **Props:** `variant: 'primary' | 'secondary' | 'joined' | 'connect'`, `onClick?: () => void`, `children: ReactNode`
- **Interactivity:** Click handler
- **Variants:**
  - Primary: Black background, white text ("Create Event")
  - Secondary: Light gray, dark text ("Join")
  - Joined: Darker gray, indicates active state
  - Connect: Standard button style

#### `Card`
- **Props:** `children: ReactNode`, `onClick?: () => void`, `className?: string`
- **Interactivity:** Optional click handler for navigation

#### `EventCard`
- **Props:** `event: Event`, `onJoin?: () => void`, `isJoined?: boolean`
- **Interactivity:**
  - Join/Joined button
  - Card click navigates to event detail

#### `ProgressBar`
- **Props:** `progress: number` (0-100), `label?: string`
- **Interactivity:** None (visual only)

#### `NotificationBell`
- **Props:** `count?: number`, `onClick?: () => void`
- **Interactivity:** Click shows notification dropdown

#### `UserAvatar`
- **Props:** `name: string`, `level?: number`, `onClick?: () => void`
- **Interactivity:** Click shows user menu

### Modal/Dialog Components

#### `CreateEventModal`
- **Props:** `isOpen: boolean`, `onClose: () => void`
- **Interactivity:**
  - Opens from "Create Event" button
  - Close button/overlay click
- **State:** `useState` for form fields (name, time, location, etc.)

## Tech Stack

### Styling
- **Tailwind CSS** for all styling
- Use Tailwind utility classes for:
  - Layout (flex, grid)
  - Colors (gray backgrounds, black buttons)
  - Spacing (padding, margins)
  - Typography (font sizes, weights)

### State Management
- **React Hooks:**
  - `useState` for:
    - Modal open/close states
    - Join/connection statuses
    - Active navigation route
    - Notification count
    - Form inputs in modals
  - `useRouter` from `next/navigation` for navigation

### Icons
- **Lucide React** (already included with shadcn/ui)
- Icons needed:
  - Calendar (Events)
  - Users/People (Communities, Participants)
  - Trophy (Leaderboards)
  - Flag (Company Challenge)
  - User (Profile)
  - Settings (Settings)
  - Bell (Notifications)
  - Plus/Create (Create Event)
  - Logout (Logout)

### Data Structure (Mock Data)

```typescript
// Types for MVP
type Activity = {
  id: string;
  title: string;
  time: string;
  location: string;
  participants: number;
  isJoined?: boolean;
};

type Event = {
  id: string;
  title: string;
  date: string;
  time: string;
  joined: number;
};

type Match = {
  id: string;
  name: string;
  matchPercentage: number;
  isConnected?: boolean;
};

type FeedActivity = {
  id: string;
  type: 'event_created' | 'badge_earned' | 'event_joined';
  message: string;
  timestamp: string;
};

type Challenge = {
  id: string;
  title: string;
  progress: number;
  teamProgress: number;
};

type Progress = {
  level: number;
  xp: number;
  xpToNext: number;
  eventsCount: number;
  badgesCount: number;
};
```

## Implementation Priority

### Phase 1: Core Layout
1. Sidebar with navigation
2. Header with Create Event button
3. Basic routing structure

### Phase 2: Dashboard Content
1. Greeting section
2. Today's Activities cards
3. This Week cards
4. Activity Feed
5. Suggested Matches
6. Recommendations
7. Company Challenge
8. Your Progress

### Phase 3: Interactivity
1. Join/Joined button states
2. Connect button states
3. Navigation between routes
4. Create Event modal
5. Notification bell dropdown

### Phase 4: Polish
1. Hover states
2. Loading states (skeleton screens)
3. Responsive design
4. Animation transitions

## Quick Start Commands

```bash
# Add shadcn components as needed
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add progress
```
