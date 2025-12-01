import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getConsentBySessionId,
  upsertConsent,
  upsertResponse,
  getResponseBySessionId,
  upsertLanguagePreference,
  getLanguagePreference,
  deleteSessionData,
} from "./db";
import { analyzePersonality } from "./personalityAnalysis";
import { processFormularioData } from "./formulario-data";
import formularioRaw from "./formulario-data.json";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Quiz y análisis de personalidad
  quiz: router({
    // Obtener consentimiento
    getConsent: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        return await getConsentBySessionId(input.sessionId);
      }),

    // Guardar consentimiento
    saveConsent: publicProcedure
      .input(z.object({
        sessionId: z.string(),
        privacyAccepted: z.boolean(),
        termsAccepted: z.boolean(),
        dataRetention: z.enum(['temporary', 'permanent']),
      }))
      .mutation(async ({ input }) => {
        await upsertConsent(
          input.sessionId,
          input.privacyAccepted,
          input.termsAccepted,
          input.dataRetention
        );
        return { success: true };
      }),

    // Guardar respuestas del formulario
    saveResponses: publicProcedure
      .input(z.object({
        sessionId: z.string(),
        responses: z.record(z.string(), z.array(z.string())),
      }))
      .mutation(async ({ input }) => {
        await upsertResponse(input.sessionId, input.responses);
        return { success: true };
      }),

    // Obtener respuestas guardadas
    getResponses: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        return await getResponseBySessionId(input.sessionId);
      }),

    // Cambiar idioma
    setLanguage: publicProcedure
      .input(z.object({
        sessionId: z.string(),
        language: z.enum(['es', 'en', 'fr', 'ca']),
      }))
      .mutation(async ({ input }) => {
        await upsertLanguagePreference(input.sessionId, input.language);
        return { success: true };
      }),

    // Obtener idioma preferido
    getLanguage: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        return await getLanguagePreference(input.sessionId);
      }),

    // Analizar personalidad
    analyzePersonality: publicProcedure
      .input(z.object({
        sessionId: z.string(),
        responses: z.record(z.string(), z.array(z.string())),
        language: z.enum(['es', 'en', 'fr', 'ca']).optional(),
      }))
      .mutation(async ({ input }) => {
        const responses: Record<number, string[]> = {};
        for (const [key, value] of Object.entries(input.responses)) {
          responses[parseInt(key)] = value;
        }

        const analysis = analyzePersonality(responses, formularioRaw, input.language || 'es');

        await upsertResponse(input.sessionId, input.responses, analysis);

        return analysis;
      }),

    // Obtener datos del formulario
    getFormulario: publicProcedure
      .query(() => {
        return processFormularioData();
      }),

    // Eliminar datos (GDPR/LOPDGDD)
    deleteData: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .mutation(async ({ input }) => {
        await deleteSessionData(input.sessionId);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
