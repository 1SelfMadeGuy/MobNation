# LIVING DYNASTY MAFIA
## GAME DESIGN DOCUMENT (GDD) v1.0

### 1. EXECUTIVE SUMMARY

**Project Name**: Living Dynasty Mafia

**Genre**: Dynamic Mafia RPG / Strategy / Life Simulation / Dynasty Simulation

**Core Pillars**:
- Living World: The world evolves regardless of player actions
- Dynasty Gameplay: Players build a family legacy across generations
- Emergent Storytelling: Stories emerge naturally from simulation systems
- Rise and Fall: Every organization and character can succeed or fail
- Dynamic Relationships: Relationships affect all aspects of gameplay

---

### 2. SCALE OF SIMULATION

**Population**:
- Small Map: 5,000–10,000 NPCs
- Medium Map: 25,000–50,000 NPCs
- Large Map: 100,000+ NPCs

Each NPC has:
- Personality
- Goals
- Relationships
- Career
- Financial Status
- Family Connections

---

### 3. CHARACTER ATTRIBUTE SYSTEM

All attributes use a 0–100 scale.

**Power Score** = (Reputation × .20) + (Influence × .25) + (Wealth × .20) + (Fear × .15) + (Leadership × .20)

**Reputation**:
- Positive Actions: +1 to +10
- Major Achievement: +10 to +25
- Public Failure: -5 to -20
- Scandal: -10 to -40

**Wealth**:
- Net Worth = Cash + Assets + Investments + Business Equity - Debt

**Loyalty** = Trust + Family Bonds + Shared History - Betrayals - Abuse
- Range: 0–100

---

### 4. TRAIT SYSTEM

Traits range from 0.0 to 1.0

Example:
- Loyal = .85
- Greedy = .20
- Paranoid = .70

**Decision Weight** = Base Weight × Trait Modifier

Example: High Loyalty decreases betrayal chance

---

### 5. PERSONALITY ENGINE

Every NPC contains Big Five Model:
- Openness (0–100)
- Conscientiousness (0–100)
- Extraversion (0–100)
- Agreeableness (0–100)
- Neuroticism (0–100)

These influence behavior generation.

---

### 6. RELATIONSHIP SYSTEM

**Relationship Score**: -100 to +100
- -100 = Hatred
- 0 = Neutral
- 100 = Devotion

**Formula**:
- Trust
- Attraction
- Shared History
- Compatibility
- Betrayals
- Conflicts

---

### 7. ROMANCE SYSTEM

**Variables**:
- Attraction
- Compatibility
- Chemistry
- Trust
- Commitment

**Relationship Success Chance** = (Attraction × .30) + (Compatibility × .25) + (Trust × .25) + (Chemistry × .20)

---

### 8. CHILD GENERATION

**Inheritance Formula**:
Child Trait = (Parent A × .40) + (Parent B × .40) + Random Mutation (.20)

Example:
Intelligence = (70 × .40) + (85 × .40) + Mutation

---

### 9. DYNASTY SYSTEM

**Tracks**:
- Family Tree
- Generational Wealth
- Family Prestige
- Family Reputation
- Historical Achievements
- Family Influence

**Dynasty Score** = (Wealth × .20) + (Prestige × .25) + (Influence × .25) + (Territories × .15) + (Historical Legacy × .15)

---

### 10. SUCCESSION SYSTEM

**Successor Evaluation**:
- Leadership × .25
- Intelligence × .20
- Loyalty × .20
- Prestige × .20
- Political Support × .15

Highest score receives strongest claim.

---

### 11. ORGANIZATION SYSTEM

Organizations contain:
- Leader
- Hierarchy
- Treasury
- Businesses
- Territories
- Members
- Allies
- Enemies

---

### 12. ORGANIZATION STABILITY

**Stability Score** = (Loyalty × .30) + (Wealth × .20) + (Leadership × .25) + (Security × .15) + (Prestige × .10)

---

### 13. ORGANIZATION RISE & FALL

**Growth Rate**:
- Recruitment
- Revenue
- Territory Expansion
- Reputation

**Decline Rate**:
- Leadership Loss
- Law Enforcement Pressure
- Internal Corruption
- Financial Problems

---

### 14. TERRITORY CONTROL

**Territory Value** = (Population × .30) + (Economic Output × .40) + (Strategic Position × .30)

**Control Strength** = Members + Influence + Fear + Public Support

---

### 15. ECONOMIC ENGINE

**Economic Cycle**:
- Expansion
- Boom
- Slowdown
- Recession
- Recovery

**Business Profit** = Revenue - Expenses (including Taxes & Theft)

---

### 16. BUSINESS SYSTEM

**Business Attributes**:
- Revenue
- Expenses
- Employees
- Market Share
- Reputation
- Security
- Growth Rate

---

### 17. LAW ENFORCEMENT SYSTEM

**Agency Variables**:
- Funding
- Personnel
- Corruption
- Technology
- Political Support

**Investigation Score** = Evidence + Witnesses + Informants + Resources

---

### 18. INFORMANT SYSTEM

**Informant Risk** = (Dissatisfaction × .35) + (Fear × .25) + (Greed × .20) + (Pressure × .20)

---

### 19. POLITICAL SYSTEM

**Political Influence** = Donations + Relationships + Public Approval + Prestige - Scandal Risk

---

### 20. EVENT GENERATOR

**Event Types**:
- Daily Events
- Weekly Events
- Monthly Events
- Annual Events
- World Events

**Examples**:
- Economic Crash
- Election
- Gang War
- Major Arrest
- Business Opportunity
- Natural Disaster
- Political Scandal

---

### 21. AI DECISION SYSTEM

Every decision evaluates:
- Risk
- Reward
- Personality
- Relationships
- Resources
- Goals

**Decision Score** = (Reward - Risk) × Personality Weight × Goal Weight

---

### 22. LIFE CYCLE SYSTEM

Stages:
- Birth
- Childhood
- Teen
- Young Adult
- Adult
- Senior
- Death

Each stage unlocks different opportunities.

---

### 23. HEALTH SYSTEM

**Health** = Physical Condition + Medical Care + Lifestyle - Age Modifier

Poor health reduces effectiveness.

---

### 24. MEMORY SYSTEM

NPCs remember:
- Betrayals
- Kindness
- Wars
- Family Events
- Business Deals
- Deaths
- Arrests

Memory influences future behavior.

---

### 25. WORLD SIMULATION LOOP

**Every Day**:
1. Update NPCs
2. Update Businesses
3. Update Relationships
4. Update Organizations
5. Update Economy
6. Generate Events
7. Advance Time
8. Repeat Forever (Unless Dynasty Extinction)

---

## Victory/Loss Conditions

**Victory**:
- Dynasty reaches maximum prestige
- Control majority of territory
- Maintain stable dynasty for X generations

**Loss**:
- All family members dead
- Dynasty destroyed
- Imprisoned with no escape
- Complete loss of territory
