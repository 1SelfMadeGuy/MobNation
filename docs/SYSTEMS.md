# Detailed System Documentation

## 1. NPC System

### NPC Data Structure

```javascript
{
  id: string,
  name: string,
  age: number,
  gender: string,
  
  // Attributes (0-100)
  attributes: {
    power: number,
    reputation: number,
    wealth: number,
    loyalty: number,
    leadership: number,
    intelligence: number,
    intimidation: number
  },
  
  // Traits (0.0-1.0)
  traits: {
    loyal: number,
    greedy: number,
    paranoid: number,
    ambitious: number,
    violent: number,
    trustworthy: number,
    charismatic: number
  },
  
  // Personality (Big Five, 0-100)
  personality: {
    openness: number,
    conscientiousness: number,
    extraversion: number,
    agreeableness: number,
    neuroticism: number
  },
  
  // State
  lifeStage: 'birth' | 'childhood' | 'teen' | 'young_adult' | 'adult' | 'senior' | 'dead',
  health: number,
  incarcerated: boolean,
  dead: boolean,
  deathDate: Date,
  
  // Social
  family: string[],  // NPC IDs
  spouseId: string | null,
  parentIds: string[],
  childrenIds: string[],
  
  // Career
  organizationId: string | null,
  position: string,
  salary: number,
  
  // Finance
  cash: number,
  netWorth: number,
  debt: number,
  
  // Relationships
  relationships: Map<string, Relationship>,
  
  // Memory
  memories: Memory[],
  
  // Goals
  goals: Goal[],
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}
```

### NPC Decision Making

```javascript
function evaluateDecision(npc, decision) {
  const reward = calculateReward(decision);
  const risk = calculateRisk(decision);
  const personalityWeight = calculatePersonalityWeight(npc, decision);
  const relationshipInfluence = calculateRelationshipInfluence(npc, decision);
  const goalWeight = calculateGoalWeight(npc, decision);
  
  const decisionScore = 
    ((reward - risk) * personalityWeight * relationshipInfluence) + goalWeight;
  
  return decisionScore > threshold ? decision : null;
}
```

## 2. Dynasty System

### Dynasty Data Structure

```javascript
{
  id: string,
  playerId: string,
  name: string,
  founder: string,  // NPC ID
  
  // Hierarchy
  leader: string,  // Current NPC ID
  members: string[],  // NPC IDs
  
  // Metrics
  prestige: number,
  reputation: number,
  wealth: number,
  influence: number,
  
  // Territory & Business
  territories: string[],
  businesses: string[],
  
  // History
  generationCount: number,
  foundedAt: Date,
  leaders: Array<{npcId: string, startDate: Date, endDate: Date}>,
  
  // Status
  active: boolean,
  bankrupted: boolean,
  extinct: boolean
}
```

### Dynasty Score Calculation

```javascript
function calculateDynastyScore(dynasty) {
  return (dynasty.wealth * 0.20) +
         (dynasty.prestige * 0.25) +
         (dynasty.influence * 0.25) +
         (controlledTerritories * 0.15) +
         (historicalLegacy * 0.15);
}
```

## 3. Organization System

### Organization Hierarchy

```javascript
{
  id: string,
  name: string,
  type: 'gang' | 'business' | 'cartel' | 'crime_ring',
  leader: string,  // NPC ID
  
  // Structure
  members: OrganizationMember[],
  hierarchy: HierarchyLevel[],
  allies: string[],
  enemies: string[],
  
  // Resources
  treasury: number,
  reputation: number,
  influence: number,
  
  // Operations
  territories: string[],
  businesses: string[],
  safehouses: string[],
  
  // State
  stability: number,
  morale: number,
  secrecy: number,
  
  createdAt: Date
}
```

### Stability Calculation

```javascript
function calculateStability(org) {
  return (org.memberLoyalty * 0.30) +
         (org.treasury / org.requiredBudget * 100 * 0.20) +
         (org.leaderPower * 0.25) +
         (org.security * 0.15) +
         (org.prestige * 0.10);
}
```

## 4. Relationship System

### Relationship Data Structure

```javascript
{
  id: string,
  npcAId: string,
  npcBId: string,
  
  score: number,  // -100 to 100
  trust: number,
  attraction: number,
  compatibility: number,
  chemistry: number,
  
  type: 'family' | 'romantic' | 'friendship' | 'business' | 'enemy' | 'ally',
  
  // History
  sharedHistory: string[],  // Event IDs
  betrayals: Betrayal[],
  conflicts: Conflict[],
  
  createdAt: Date,
  updatedAt: Date
}
```

### Relationship Score Update

```javascript
function updateRelationshipScore(relationship, event) {
  let delta = 0;
  
  switch(event.type) {
    case 'shared_success':
      delta = 5;
      break;
    case 'betrayal':
      delta = -20;
      break;
    case 'help_in_crisis':
      delta = 15;
      break;
    case 'conflict':
      delta = -10;
      break;
  }
  
  relationship.score = Math.max(-100, Math.min(100, relationship.score + delta));
  return relationship;
}
```

## 5. Economy System

### Business Structure

```javascript
{
  id: string,
  name: string,
  type: 'legitimate' | 'illegal' | 'front',
  
  owner: string,  // NPC or Organization ID
  manager: string,  // NPC ID
  employees: string[],  // NPC IDs
  
  // Finance
  revenue: number,
  expenses: number,
  profit: number,
  treasury: number,
  marketShare: number,
  
  // Operations
  territory: string,  // Territory ID
  reputation: number,
  security: number,
  growthRate: number,
  
  // State
  active: boolean,
  investigated: boolean,
  closed: boolean
}
```

### Profit Calculation

```javascript
function calculateProfit(business) {
  let profit = business.revenue - business.expenses;
  
  // Taxes (for legitimate)
  if (business.type === 'legitimate') {
    profit -= calculateTaxes(profit);
  }
  
  // Losses to theft
  const theftLoss = business.revenue * (1 - business.security / 100);
  profit -= theftLoss;
  
  return profit;
}
```

## 6. Event System

### Event Types

```javascript
{
  // Daily Events (triggered daily for affected NPCs/orgs)
  - relationshipDrift
  - healthChange
  - careerProgression
  - betrayalOpportunity
  
  // Weekly Events
  - businessPerformance
  - organizationalShift
  - romanticProgression
  - conflictEscalation
  
  // Monthly Events
  - economicCycle
  - policePressure
  - politicalShift
  - territoryControl
  
  // Annual Events
  - election
  - recession/boom
  - organization founding/dissolution
  - major crimes/arrests
}
```

### Event Structure

```javascript
{
  id: string,
  type: string,
  timestamp: Date,
  severity: number,  // 0-100
  
  affectedNPCs: string[],
  affectedOrganizations: string[],
  affectedTerritories: string[],
  
  description: string,
  consequences: Consequence[],
  
  isPublic: boolean,
  publicKnowledge: number,  // 0-100
  
  resolved: boolean,
  resolutionDate: Date
}
```

## 7. Memory System

### Memory Data Structure

```javascript
{
  id: string,
  npcId: string,
  
  type: 'betrayal' | 'kindness' | 'conflict' | 'romance' | 'family' | 'business' | 'death' | 'arrest',
  
  description: string,
  involvedNPCs: string[],
  date: Date,
  
  emotionalImpact: number,  // -100 to 100
  significance: number,  // 0-100 (how likely to be remembered)
  
  influenced: boolean,  // Whether this memory influences current decisions
  
  createdAt: Date,
  lastRecalledAt: Date
}
```

## 8. Life Cycle System

### Age-Based Stages

```javascript
const lifeStages = {
  birth: [0, 2],
  childhood: [3, 12],
  teen: [13, 18],
  youngAdult: [19, 35],
  adult: [36, 60],
  senior: [61, 100],
  dead: [101, Infinity]
};

function getLifeStage(age) {
  for (const [stage, [min, max]] of Object.entries(lifeStages)) {
    if (age >= min && age <= max) return stage;
  }
}
```

### Stage-Based Opportunities

- **Birth-Childhood**: Family bonding, education
- **Teen**: First business deals, romance possibilities
- **Young Adult**: Career launch, organization joining
- **Adult**: Leadership opportunities, peak influence
- **Senior**: Mentorship, succession planning

## 9. Political System

### Political Influence

```javascript
function calculatePoliticalInfluence(npc) {
  return npc.donations * 0.25 +
         npc.relationshipsWith_politicians * 0.25 +
         npc.publicApproval * 0.25 +
         npc.prestige * 0.15 -
         npc.scandalIndex * 0.10;
}
```

### Corruption System

- **Low Corruption**: Officials harder to bribe, investigations thorough
- **High Corruption**: Easy to influence, slower investigations
- **Corruption Events**: Chance official demands payment, investigation sabotage
