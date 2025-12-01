import { describe, expect, it } from "vitest";
import {
  calculatePersonalityScores,
  getDominantPersonality,
  calculatePercentages,
  generateFeedback,
  analyzePersonality,
  type PersonalityScore,
} from "./personalityAnalysis";

describe("Personality Analysis", () => {
  const mockQuestionData = [
    {
      id: 1,
      rubro: "MENTE",
      pregunta: "¿Presenta ansiedad?",
      personalidades: {
        psora: "Preocupación por el futuro",
        psycosis: "Ansiedad obsesiva",
        syphilis: "Ansiedad oscura",
        tuberculinum: "Inquietud mental",
        carcinocinum: "Ansiedad anticipatoria",
      },
    },
    {
      id: 2,
      rubro: "SUEÑO",
      pregunta: "¿Cómo es la calidad de su sueño?",
      personalidades: {
        psora: "Sueño ligero",
        psycosis: "Sueño pesado",
        syphilis: "Insomnio profundo",
        tuberculinum: "Sueño inquieto",
        carcinocinum: "Insomnio por preocupación",
      },
    },
  ];

  describe("calculatePersonalityScores", () => {
    it("should calculate scores correctly", () => {
      const responses: Record<number, string[]> = {
        1: ["psora", "psycosis"],
        2: ["psora"],
      };

      const scores = calculatePersonalityScores(responses, mockQuestionData);

      expect(scores.psora).toBe(2);
      expect(scores.psycosis).toBe(1);
      expect(scores.syphilis).toBe(0);
      expect(scores.tuberculinum).toBe(0);
      expect(scores.carcinocinum).toBe(0);
    });

    it("should handle empty responses", () => {
      const responses: Record<number, string[]> = {};
      const scores = calculatePersonalityScores(responses, mockQuestionData);

      expect(scores.psora).toBe(0);
      expect(scores.psycosis).toBe(0);
      expect(scores.syphilis).toBe(0);
      expect(scores.tuberculinum).toBe(0);
      expect(scores.carcinocinum).toBe(0);
    });
  });

  describe("getDominantPersonality", () => {
    it("should identify dominant personality", () => {
      const scores: PersonalityScore = {
        psora: 5,
        psycosis: 3,
        syphilis: 2,
        tuberculinum: 1,
        carcinocinum: 0,
      };

      const dominant = getDominantPersonality(scores);
      expect(dominant).toBe("psora");
    });

    it("should default to psora when all scores are zero", () => {
      const scores: PersonalityScore = {
        psora: 0,
        psycosis: 0,
        syphilis: 0,
        tuberculinum: 0,
        carcinocinum: 0,
      };

      const dominant = getDominantPersonality(scores);
      expect(dominant).toBe("psora");
    });
  });

  describe("calculatePercentages", () => {
    it("should calculate percentages correctly", () => {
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

    it("should handle zero total", () => {
      const scores: PersonalityScore = {
        psora: 0,
        psycosis: 0,
        syphilis: 0,
        tuberculinum: 0,
        carcinocinum: 0,
      };

      const percentages = calculatePercentages(scores);

      expect(Object.values(percentages).every(p => p === 0)).toBe(true);
    });
  });

  describe("generateFeedback", () => {
    it("should generate Spanish feedback for psora", () => {
      const feedback = generateFeedback("psora", "es");
      expect(feedback).toContain("Psórica");
      expect(feedback).toContain("preocupación");
    });

    it("should generate English feedback for psycosis", () => {
      const feedback = generateFeedback("psycosis", "en");
      expect(feedback).toContain("Psycotic");
      expect(feedback).toContain("rigidity");
    });

    it("should generate French feedback", () => {
      const feedback = generateFeedback("syphilis", "fr");
      expect(feedback).toContain("Syphilitique");
    });

    it("should generate Catalan feedback", () => {
      const feedback = generateFeedback("tuberculinum", "ca");
      expect(feedback).toContain("Tuberculínica");
    });

    it("should default to Spanish when language is not supported", () => {
      const feedback = generateFeedback("carcinocinum", "es");
      expect(feedback).toContain("Carcinogénica");
    });
  });

  describe("analyzePersonality", () => {
    it("should perform complete personality analysis", () => {
      const responses: Record<number, string[]> = {
        1: ["psora", "psycosis"],
        2: ["psora"],
      };

      const analysis = analyzePersonality(responses, mockQuestionData, "es");

      expect(analysis.dominantPersonality).toBe("psora");
      expect(analysis.scores.psora).toBe(2);
      expect(analysis.scores.psycosis).toBe(1);
      expect(analysis.percentages.psora).toBe(67);
      expect(analysis.activeSymptoms.total).toBe(2);
      expect(analysis.feedback).toContain("Psórica");
    });

    it("should count active symptoms by rubro", () => {
      const responses: Record<number, string[]> = {
        1: ["psora"],
        2: ["psycosis"],
      };

      const analysis = analyzePersonality(responses, mockQuestionData, "es");

      expect(analysis.activeSymptoms.byRubro["MENTE"]).toBe(1);
      expect(analysis.activeSymptoms.byRubro["SUEÑO"]).toBe(1);
      expect(analysis.activeSymptoms.total).toBe(2);
    });
  });
});
