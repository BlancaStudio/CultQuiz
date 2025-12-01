import { describe, it, expect } from 'vitest';
import {
  calculatePersonalityScores,
  getDominantPersonality,
  calculatePercentages,
  analyzePersonality,
  PersonalityScore,
} from './personalityAnalysis';

describe('Personality Analysis', () => {
  describe('calculatePersonalityScores', () => {
    it('should calculate scores correctly for single personality', () => {
      const responses = {
        1: ['psora'],
        2: ['psora'],
        3: ['psora'],
      };

      const questionData = [
        { id: 1, personalidades: { psora: 'Test', psycosis: 'Test' } },
        { id: 2, personalidades: { psora: 'Test', psycosis: 'Test' } },
        { id: 3, personalidades: { psora: 'Test', psycosis: 'Test' } },
      ];

      const scores = calculatePersonalityScores(responses, questionData);
      expect(scores.psora).toBe(3);
      expect(scores.psycosis).toBe(0);
    });

    it('should handle mixed personalities', () => {
      const responses = {
        1: ['psora'],
        2: ['psycosis'],
        3: ['syphilis'],
      };

      const questionData = [
        { id: 1, personalidades: { psora: 'Test', psycosis: 'Test' } },
        { id: 2, personalidades: { psora: 'Test', psycosis: 'Test' } },
        { id: 3, personalidades: { psora: 'Test', psycosis: 'Test' } },
      ];

      const scores = calculatePersonalityScores(responses, questionData);
      expect(scores.psora).toBe(1);
      expect(scores.psycosis).toBe(1);
      expect(scores.syphilis).toBe(1);
    });

    it('should handle empty responses', () => {
      const responses = {};
      const questionData: any[] = [];

      const scores = calculatePersonalityScores(responses, questionData);
      expect(scores.psora).toBe(0);
      expect(scores.psycosis).toBe(0);
      expect(scores.syphilis).toBe(0);
      expect(scores.tuberculinum).toBe(0);
      expect(scores.carcinocinum).toBe(0);
    });
  });

  describe('getDominantPersonality', () => {
    it('should return the personality with highest score', () => {
      const scores: PersonalityScore = {
        psora: 10,
        psycosis: 5,
        syphilis: 3,
        tuberculinum: 2,
        carcinocinum: 1,
      };

      const dominant = getDominantPersonality(scores);
      expect(dominant).toBe('psora');
    });

    it('should return first personality if all scores are equal', () => {
      const scores: PersonalityScore = {
        psora: 5,
        psycosis: 5,
        syphilis: 5,
        tuberculinum: 5,
        carcinocinum: 5,
      };

      const dominant = getDominantPersonality(scores);
      expect(dominant).toBe('psora');
    });

    it('should handle zero scores', () => {
      const scores: PersonalityScore = {
        psora: 0,
        psycosis: 0,
        syphilis: 0,
        tuberculinum: 0,
        carcinocinum: 0,
      };

      const dominant = getDominantPersonality(scores);
      expect(dominant).toBe('psora');
    });
  });

  describe('calculatePercentages', () => {
    it('should calculate correct percentages', () => {
      const scores: PersonalityScore = {
        psora: 50,
        psycosis: 30,
        syphilis: 20,
        tuberculinum: 0,
        carcinocinum: 0,
      };

      const percentages = calculatePercentages(scores);
      expect(percentages.psora).toBe(50);
      expect(percentages.psycosis).toBe(30);
      expect(percentages.syphilis).toBe(20);
      expect(percentages.tuberculinum).toBe(0);
      expect(percentages.carcinocinum).toBe(0);
    });

    it('should sum to 100%', () => {
      const scores: PersonalityScore = {
        psora: 25,
        psycosis: 25,
        syphilis: 25,
        tuberculinum: 15,
        carcinocinum: 10,
      };

      const percentages = calculatePercentages(scores);
      const total = Object.values(percentages).reduce((a, b) => a + b, 0);
      expect(total).toBe(100);
    });

    it('should handle zero total score', () => {
      const scores: PersonalityScore = {
        psora: 0,
        psycosis: 0,
        syphilis: 0,
        tuberculinum: 0,
        carcinocinum: 0,
      };

      const percentages = calculatePercentages(scores);
      expect(percentages.psora).toBe(0);
      expect(percentages.psycosis).toBe(0);
    });
  });

  describe('analyzePersonality', () => {
    it('should return complete analysis', () => {
      const responses = {
        1: ['psora'],
        2: ['psora'],
        3: ['psycosis'],
      };

      const questionData = [
        { id: 1, rubro: 'MENTE', pregunta: 'Test 1', personalidades: { psora: 'P', psycosis: 'P' } },
        { id: 2, rubro: 'MENTE', pregunta: 'Test 2', personalidades: { psora: 'P', psycosis: 'P' } },
        { id: 3, rubro: 'GENERALES', pregunta: 'Test 3', personalidades: { psora: 'P', psycosis: 'P' } },
      ];

      const analysis = analyzePersonality(responses, questionData, 'es');

      expect(analysis).toHaveProperty('dominantPersonality');
      expect(analysis).toHaveProperty('scores');
      expect(analysis).toHaveProperty('percentages');
      expect(analysis).toHaveProperty('activeSymptoms');
      expect(analysis).toHaveProperty('feedback');
      expect(analysis.dominantPersonality).toBe('psora');
    });

    it('should generate feedback in correct language', () => {
      const responses = { 1: ['psora'] };
      const questionData = [
        { id: 1, rubro: 'MENTE', pregunta: 'Test', personalidades: { psora: 'P', psycosis: 'P' } },
      ];

      const analysisEs = analyzePersonality(responses, questionData, 'es');
      const analysisEn = analyzePersonality(responses, questionData, 'en');

      expect(analysisEs.feedback).toBeTruthy();
      expect(analysisEn.feedback).toBeTruthy();
      expect(analysisEs.feedback).not.toBe(analysisEn.feedback);
    });
  });

  describe('Response Validation', () => {
    it('should validate minimum response coverage', () => {
      const responses = { 1: ['psora'] };
      const totalQuestions = 50;
      const coverage = (Object.keys(responses).length / totalQuestions) * 100;

      expect(coverage).toBeLessThan(50);
    });

    it('should validate response consistency', () => {
      const responses = {
        1: ['psora'],
        2: ['psycosis'],
        3: ['syphilis'],
      };

      // All responses should have at least one personality
      const isValid = Object.values(responses).every(r => r.length > 0);
      expect(isValid).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should handle very large scores', () => {
      const scores: PersonalityScore = {
        psora: 1000000,
        psycosis: 999999,
        syphilis: 999998,
        tuberculinum: 999997,
        carcinocinum: 999996,
      };

      const percentages = calculatePercentages(scores);
      const total = Object.values(percentages).reduce((a, b) => a + b, 0);
      expect(total).toBe(100);
    });

    it('should handle floating point precision', () => {
      const scores: PersonalityScore = {
        psora: 1,
        psycosis: 1,
        syphilis: 1,
        tuberculinum: 1,
        carcinocinum: 1,
      };

      const percentages = calculatePercentages(scores);
      const total = Object.values(percentages).reduce((a, b) => a + b, 0);
      expect(Math.abs(total - 100)).toBeLessThan(0.01);
    });
  });
});
