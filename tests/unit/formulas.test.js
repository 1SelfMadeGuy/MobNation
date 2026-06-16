/**
 * Unit tests for game formulas
 */

const formulas = require('../../shared/formulas/index');

describe('Game Formulas', () => {
  describe('Power Score Calculation', () => {
    it('should calculate power score correctly', () => {
      const character = {
        reputation: 80,
        influence: 75,
        wealth: 90,
        fear: 60,
        leadership: 85
      };
      
      const powerScore = formulas.calculatePowerScore(character);
      expect(powerScore).toBeGreaterThan(0);
      expect(powerScore).toBeLessThanOrEqual(100);
    });
  });
  
  describe('Dynasty Score Calculation', () => {
    it('should calculate dynasty score correctly', () => {
      const dynasty = {
        wealth: 100,
        prestige: 90,
        influence: 85,
        territories: 5,
        legacy: 70
      };
      
      const score = formulas.calculateDynastyScore(dynasty);
      expect(score).toBeGreaterThan(0);
    });
  });
  
  describe('Stability Calculation', () => {
    it('should calculate organization stability', () => {
      const org = {
        memberLoyalty: 75,
        treasury: 50000,
        requiredBudget: 100000,
        leaderPower: 80,
        security: 70,
        prestige: 65
      };
      
      const stability = formulas.calculateOrganizationStability(org);
      expect(stability).toBeGreaterThanOrEqual(0);
    });
  });
});
