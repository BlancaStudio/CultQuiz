import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, responses, consents, languagePreferences } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Crear o actualizar una sesión de respuestas
 */
export async function upsertResponse(sessionId: string, responseData: Record<string, unknown>, personalityResults?: Record<string, unknown>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(responses).values({
    sessionId,
    responseData: JSON.stringify(responseData),
    personalityResults: personalityResults ? JSON.stringify(personalityResults) : null,
  }).onDuplicateKeyUpdate({
    set: {
      responseData: JSON.stringify(responseData),
      personalityResults: personalityResults ? JSON.stringify(personalityResults) : null,
    },
  });
}

/**
 * Obtener respuestas por sessionId
 */
export async function getResponseBySessionId(sessionId: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(responses).where(eq(responses.sessionId, sessionId)).limit(1);
  if (result.length === 0) return undefined;

  const row = result[0];
  return {
    ...row,
    responseData: row.responseData ? JSON.parse(row.responseData) : null,
    personalityResults: row.personalityResults ? JSON.parse(row.personalityResults) : null,
  };
}

/**
 * Crear o actualizar consentimiento
 */
export async function upsertConsent(sessionId: string, privacyAccepted: boolean, termsAccepted: boolean, dataRetention: 'temporary' | 'permanent' = 'temporary', ipAddress?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(consents).values({
    sessionId,
    privacyAccepted: privacyAccepted ? 1 : 0,
    termsAccepted: termsAccepted ? 1 : 0,
    dataRetention,
    ipAddress,
  }).onDuplicateKeyUpdate({
    set: {
      privacyAccepted: privacyAccepted ? 1 : 0,
      termsAccepted: termsAccepted ? 1 : 0,
      dataRetention,
      ipAddress,
    },
  });
}

/**
 * Obtener consentimiento por sessionId
 */
export async function getConsentBySessionId(sessionId: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(consents).where(eq(consents.sessionId, sessionId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Actualizar preferencia de idioma
 */
export async function upsertLanguagePreference(sessionId: string, language: 'es' | 'en' | 'fr' | 'ca') {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(languagePreferences).values({
    sessionId,
    language,
  }).onDuplicateKeyUpdate({
    set: { language },
  });
}

/**
 * Obtener preferencia de idioma
 */
export async function getLanguagePreference(sessionId: string) {
  const db = await getDb();
  if (!db) return 'es';

  const result = await db.select().from(languagePreferences).where(eq(languagePreferences.sessionId, sessionId)).limit(1);
  return result.length > 0 ? result[0].language : 'es';
}

/**
 * Eliminar todos los datos de una sesión (GDPR/LOPDGDD)
 */
export async function deleteSessionData(sessionId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(responses).where(eq(responses.sessionId, sessionId));
  await db.delete(consents).where(eq(consents.sessionId, sessionId));
  await db.delete(languagePreferences).where(eq(languagePreferences.sessionId, sessionId));
}

// TODO: add feature queries here as your schema grows.
