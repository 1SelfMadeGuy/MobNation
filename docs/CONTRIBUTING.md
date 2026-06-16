# Contributing to Living Dynasty Mafia

Thank you for your interest in contributing! Here are the guidelines.

## Development Setup

### Prerequisites
- Node.js v16+
- PostgreSQL 13+
- Redis 6+
- Git

### Installation

```bash
# Clone repository
git clone https://github.com/1SelfMadeGuy/MobNation.git
cd MobNation

# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install && cd ..

# Install frontend dependencies
cd frontend && npm install && cd ..

# Setup environment
cp .env.example .env

# Setup database
cd backend && npm run migrate && npm run seed && cd ..
```

## Development Workflow

### Running the Project

```bash
# Terminal 1: Backend server
cd backend && npm run dev

# Terminal 2: Frontend development
cd frontend && npm start

# Optional: Backend simulation worker
cd backend && npm run worker:sim
```

### Code Style

```bash
# Lint code
npm run lint

# Format code
npm run format
```

### Testing

```bash
# Run all tests
npm test

# Run specific test suite
cd backend && npm test -- simulations.test.js

# Watch mode
npm run test:watch
```

## Git Workflow

1. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and commit:
   ```bash
   git add .
   git commit -m "feat: description of your changes"
   ```

3. Push and create a Pull Request:
   ```bash
   git push origin feature/your-feature-name
   ```
```
