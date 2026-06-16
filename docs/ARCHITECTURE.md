# Technical Architecture

## System Overview

```
┌─────────────────────────────────────────────────┐
│           Frontend (React + Redux)              │
│  Game UI | Dynasty View | NPC Interaction       │
└──────────────────┬──────────────────────────────┘
                   │ WebSocket + REST API
┌──────────────────▼──────────────────────────────┐
│         Backend Server (Express.js)             │
│  API Routes | Authentication | Middleware      │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│   Simulation Engine (World State Manager)       │
├──────────────────────────────────────────────────┤
│ ┌─ NPC Engine      ┌─ Organization Engine      │
│ │ ┌─ Personality   │ ┌─ Hierarchy             │
│ │ ├─ Relationships │ ├─ Treasury              │
│ │ ├─ Memory        │ ├─ Territories           │
│ │ └─ Goals         │ └─ Stability             │
│ │                  │                          │
│ ├─ Economy Engine   ├─ Law Enforcement       │
│ │ ├─ Businesses    │ ├─ Investigations       │
│ │ ├─ Markets       │ ├─ Corruption           │
│ │ └─ Cycles        │ └─ Pressure             │
│ │                  │                          │
│ ├─ Event Generator  └─ Political System       │
│ │ ├─ Daily Events   ├─ Elections             │
│ │ ├─ Random Events  ├─ Influence             │
│ │ └─ Emergent       └─ Support               │
│ │                                             │
│ └─ AI Decision System                         │
│   ├─ Risk/Reward Evaluation                   │
│   ├─ Personality Modifiers                    │
│   └─ Goal Prioritization                      │
└──────────────┬──────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────┐
│    Data Persistence Layer                       │
├──────────────────────────────────────────────────┤
│  PostgreSQL Database | Redis Cache              │
└──────────────────────────────────────────────────┘
```

## Backend Architecture

### Server Layer
- Express.js HTTP server
- Socket.IO for real-time updates
- JWT authentication
- Request validation middleware

### Simulation Engine
Runs in separate process(es) to handle complex calculations:

#### Core Components:

1. **World State Manager**
   - Maintains current game world state
   - Coordinates all subsystems
   - Handles time progression

2. **NPC Engine**
   - Personality generation
   - Relationship calculations
   - Goal management
   - Life cycle progression
   - Memory system

3. **Organization Engine**
   - Hierarchy management
   - Stability calculations
   - Territory control
   - Succession mechanics

4. **Economy Engine**
   - Market simulation
   - Business management
   - Wealth distribution
   - Economic cycles

5. **Event Generator**
   - Daily/weekly/monthly event scheduling
   - Random event generation
   - Event consequence resolution

6. **AI Decision System**
   - Risk/reward calculations
   - Personality-based weighting
   - Goal prioritization
   - Relationship influence

7. **Law Enforcement System**
   - Investigation tracking
   - Corruption mechanics
   - Political pressure

### Database Schema

**Core Tables**:
- `users` - Player accounts
- `games` - Game instances
- `dynasties` - Family data
- `npcs` - NPC data
- `organizations` - Gang/business data
- `relationships` - NPC relationships
- `territories` - Territory ownership
- `businesses` - Business entities
- `events` - Historical events
- `memories` - NPC memories
- `world_state` - Current world state snapshots

### Caching Strategy

**Redis Usage**:
- Session management
- Frequently accessed game state
- Leaderboards
- Rate limiting
- WebSocket subscriptions

## Frontend Architecture

### Component Hierarchy

```
App
├── Game Container
│   ├── Header/Navigation
│   ├── Main Game View
│   │   ├── Dynasty View
│   │   ├── Map View
│   │   ├── NPC Interaction
│   │   ├── Organization Management
│   │   └── Economy Dashboard
│   └── Sidebar/Info Panel
└── Modals/Overlays
    ├── NPC Details
    ├── Relationship View
    ├── Business Management
    └── Notifications
```

### State Management (Redux)

**Store Structure**:
```javascript
{
  auth: { user, token },
  game: { currentGame, isPaused, speed },
  dynasty: { family, prestige, wealth },
  npcs: { all, selected, filters },
  organizations: { all, playerOrg },
  economy: { markets, cycles },
  ui: { activeTab, modal, notifications }
}
```

### API Communication

**REST Endpoints** (HTTP):
- User management
- Game CRUD
- Data queries

**WebSocket Events** (Real-time):
- Daily updates
- Event notifications
- Relationship changes
- Combat/conflict resolution
- Popups/alerts

## Simulation Loop

### Update Frequency
- **Server Tick**: 1000ms (1 second per in-game day)
- **Database Sync**: Every 10 ticks
- **Event Broadcast**: Real-time via WebSocket
- **State Snapshot**: Every 100 ticks (for save/resume)

### Tick Process

```
1. Update NPCs
   ├─ Personality-based decisions
   ├─ Relationship changes
   ├─ Health updates
   └─ Aging/life events

2. Update Organizations
   ├─ Stability recalculation
   ├─ Hierarchy changes
   ├─ Recruitment/departures
   └─ Territory conflicts

3. Update Relationships
   ├─ Trust changes
   ├─ Memory influence
   ├─ Romance progression
   └─ Conflict resolution

4. Update Economy
   ├─ Business performance
   ├─ Market cycles
   ├─ Taxation/theft
   └─ Investment returns

5. Generate Events
   ├─ Random events
   ├─ Scheduled events
   ├─ Consequence resolution
   └─ Notifications

6. Update World State
   ├─ Population changes
   ├─ Territory shifts
   ├─ Power redistribution
   └─ Snapshots/saves

7. Broadcast Updates
   ├─ Send WebSocket events
   ├─ Cache updates
   └─ Advance game time
```

## Performance Considerations

### Optimization Strategies

1. **Entity Pooling**
   - Reuse NPC/event objects
   - Reduce garbage collection

2. **Spatial Hashing**
   - Divide map into regions
   - Only update relevant entities

3. **Priority-based Updates**
   - Update important NPCs more frequently
   - Batch updates for distant NPCs

4. **Lazy Loading**
   - Load NPC details on-demand
   - Stream data to frontend

5. **Caching**
   - Cache frequently calculated values
   - Invalidate on relevant changes

## Scalability

### Current Target
- 25,000-50,000 NPCs
- 1000+ concurrent players

### Scaling Options
- **Horizontal**: Multiple simulation workers
- **Database**: PostgreSQL partitioning
- **Caching**: Redis cluster
- **API**: Load balancer (nginx)
