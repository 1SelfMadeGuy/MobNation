// Game Constants

export const ATTRIBUTE_SCALE = { MIN: 0, MAX: 100 };
export const TRAIT_SCALE = { MIN: 0.0, MAX: 1.0 };
export const PERSONALITY_SCALE = { MIN: 0, MAX: 100 };
export const RELATIONSHIP_SCALE = { MIN: -100, MAX: 100 };

export const LIFE_STAGES = {
  BIRTH: 'birth',
  CHILDHOOD: 'childhood',
  TEEN: 'teen',
  YOUNG_ADULT: 'young_adult',
  ADULT: 'adult',
  SENIOR: 'senior',
  DEAD: 'dead'
};

export const LIFE_STAGE_AGES = {
  birth: [0, 2],
  childhood: [3, 12],
  teen: [13, 18],
  young_adult: [19, 35],
  adult: [36, 60],
  senior: [61, 100],
  dead: [101, Infinity]
};

export const ORGANIZATION_TYPES = {
  GANG: 'gang',
  BUSINESS: 'business',
  CARTEL: 'cartel',
  CRIME_RING: 'crime_ring'
};

export const BUSINESS_TYPES = {
  LEGITIMATE: 'legitimate',
  ILLEGAL: 'illegal',
  FRONT: 'front'
};

export const MAP_SIZES = {
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large'
};

export const MAP_POPULATIONS = {
  small: { min: 5000, max: 10000 },
  medium: { min: 25000, max: 50000 },
  large: { min: 100000, max: 200000 }
};

export const EVENT_FREQUENCIES = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  ANNUAL: 'annual',
  RANDOM: 'random'
};

export const SIMULATION_TICK_RATE = 1000; // 1 second = 1 in-game day
export const DATABASE_SYNC_INTERVAL = 10; // Sync every 10 ticks
export const STATE_SNAPSHOT_INTERVAL = 100; // Snapshot every 100 ticks

export const FORMULAS = {
  POWER_SCORE: {
    REPUTATION_WEIGHT: 0.20,
    INFLUENCE_WEIGHT: 0.25,
    WEALTH_WEIGHT: 0.20,
    FEAR_WEIGHT: 0.15,
    LEADERSHIP_WEIGHT: 0.20
  },
  DYNASTY_SCORE: {
    WEALTH_WEIGHT: 0.20,
    PRESTIGE_WEIGHT: 0.25,
    INFLUENCE_WEIGHT: 0.25,
    TERRITORIES_WEIGHT: 0.15,
    LEGACY_WEIGHT: 0.15
  },
  ORGANIZATION_STABILITY: {
    LOYALTY_WEIGHT: 0.30,
    WEALTH_WEIGHT: 0.20,
    LEADERSHIP_WEIGHT: 0.25,
    SECURITY_WEIGHT: 0.15,
    PRESTIGE_WEIGHT: 0.10
  },
  ROMANCE_SUCCESS: {
    ATTRACTION_WEIGHT: 0.30,
    COMPATIBILITY_WEIGHT: 0.25,
    TRUST_WEIGHT: 0.25,
    CHEMISTRY_WEIGHT: 0.20
  },
  INFORMANT_RISK: {
    DISSATISFACTION_WEIGHT: 0.35,
    FEAR_WEIGHT: 0.25,
    GREED_WEIGHT: 0.20,
    PRESSURE_WEIGHT: 0.20
  }
};
