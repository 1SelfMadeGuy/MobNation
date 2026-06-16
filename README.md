# Living Dynasty Mafia

**A Dynamic Mafia RPG / Strategy / Life Simulation Game**

## Overview

Living Dynasty Mafia is a complex, emergent simulation game where players build and manage a criminal dynasty across generations. The world lives and evolves independently, with thousands of NPCs pursuing their own goals, relationships, and ambitions.

### Core Pillars
- **Living World**: The simulation continues whether you're playing or not
- **Dynasty Gameplay**: Build a family legacy across generations
- **Emergent Storytelling**: Stories arise naturally from simulation interactions
- **Rise and Fall**: Every organization and character can succeed or fail
- **Dynamic Relationships**: Relationships affect all gameplay aspects

## Project Structure

```
Living Dynasty Mafia/
├── docs/                          # Documentation
│   ├── GDD.md                     # Game Design Document
│   ├── ARCHITECTURE.md            # Technical architecture
│   ├── API.md                     # Backend API documentation
│   └── SYSTEMS.md                 # Detailed system documentation
├── backend/                       # Game Server & Simulation Engine
│   ├── server/                    # Express.js server
│   │   ├── routes/                # API endpoints
│   │   ├── middleware/            # Authentication, logging
│   │   └── config/                # Server configuration
│   ├── simulation/                # Core simulation engine
│   │   ├── world/                 # World state management
│   │   ├── npc/                   # NPC engine
│   │   ├── personality/           # Personality & trait systems
│   │   ├── relationships/         # Relationship management
│   │   ├── organization/          # Gang/business logic
│   │   ├── economy/               # Economic simulation
│   │   ├── events/                # Event generator
│   │   ├── ai-decision/           # AI decision making
│   │   └── update-loop.js         # Daily simulation tick
│   ├── database/                  # Database models & queries
│   │   ├── models/                # Data schemas
│   │   ├── migrations/            # Database migrations
│   │   └── queries/               # Common queries
│   ├── services/                  # Business logic
│   │   ├── auth-service.js
│   │   ├── game-service.js
│   │   ├── npc-service.js
│   │   └── organization-service.js
│   ├── package.json
│   └── server.js                  # Entry point
├── frontend/                      # Game Client (React)
│   ├── src/
│   │   ├── components/            # React components
│   │   │   ├── Game/              # Main game UI
│   │   │   ├── Dynasty/           # Dynasty management
│   │   │   ├── NPC/               # NPC interaction
│   │   │   ├── Organization/      # Organization management
│   │   │   ├── Economy/           # Economic overview
│   │   │   ├── Map/               # Territory map
│   │   │   └── UI/                # Reusable UI components
│   │   ├── pages/                 # Page components
│   │   ├── services/              # API clients
│   │   ├── redux/                 # State management
│   │   │   ├── slices/
│   │   │   ├── store.js
│   │   │   └── hooks.js
│   │   ├── styles/                # Global styles
│   │   ├── utils/                 # Utilities
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── .env.example
├── shared/                        # Shared utilities & constants
│   ├── constants/                 # Game constants
│   ├── types/                     # Shared TypeScript types
│   ├── utils/                     # Shared utilities
│   └── formulas/                  # Calculation formulas
├── tests/                         # Test suites
│   ├── unit/                      # Unit tests
│   ├── integration/               # Integration tests
│   ├── simulation/                # Simulation tests
│   └── performance/               # Performance tests
├── config/                        # Configuration files
│   ├── database.config.js
│   ├── game.config.js
│   └── server.config.js
├── .env.example                   # Environment template
├── docker-compose.yml             # Docker setup
├── package.json                   # Root package
└── README.md                      # This file
```

## Key Systems

### 1. Character System
- Attributes (0-100 scale): Power, Reputation, Wealth, Loyalty
- Traits (0.0-1.0): Loyalty, Greed, Paranoia, etc.
- Personality (Big Five): Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism
- Life Cycle: Birth → Childhood → Teen → Young Adult → Adult → Senior → Death

### 2. Dynasty System
- Family Tree tracking across generations
- Generational wealth and prestige
- Succession mechanics
- Legacy scoring

### 3. Organization System
- Gang/business hierarchies
- Territory control
- Stability mechanics
- Rise and fall dynamics

### 4. Relationship Engine
- Dynamic relationships (-100 to +100)
- Romance system with compatibility
- Betrayal tracking
- Memory system

### 5. Economic Engine
- Business management
- Market cycles
- Taxation and theft
- Investment system

### 6. Simulation Loop
- Daily world updates
- Event generation
- AI decision making
- Population changes

## Technology Stack

### Backend
- **Node.js + Express.js** - Server framework
- **PostgreSQL** - Primary database
- **Redis** - Caching & session management
- **Socket.IO** - Real-time updates

### Frontend
- **React** - UI framework
- **Redux** - State management
- **D3.js** - Data visualization (family trees, maps)
- **Tailwind CSS** - Styling

### Development
- **TypeScript** - Type safety
- **Jest** - Testing
- **Docker** - Containerization

## Getting Started

### Prerequisites
- Node.js (v16+)
- PostgreSQL (v13+)
- Redis (v6+)
- Docker & Docker Compose (optional)

### Installation

```bash
# Install dependencies
cd backend && npm install
cd ../frontend && npm install
cd ..

# Setup environment
cp .env.example .env

# Setup database
cd backend
npm run migrate
cd ..
```

### Running the Game

```bash
# Start backend server
cd backend && npm start

# Start frontend (in another terminal)
cd frontend && npm start

# Start with Docker
docker-compose up
```

## Development

```bash
# Run tests
npm test

# Run with watch mode
npm run dev

# Build for production
npm run build
```

## Documentation

See the `docs/` folder for:
- Complete Game Design Document
- Technical Architecture
- API Reference
- System Details

## Contributing

See `docs/CONTRIBUTING.md` for guidelines.

## License

MIT

## Status

**Alpha Development** - v0.1.0
