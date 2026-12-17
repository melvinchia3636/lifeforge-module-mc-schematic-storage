import { eq } from 'drizzle-orm'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'

import type { BuiltModuleSchema } from '@lifeforge/drizzle'

import type { MCSchematicStorageSchema } from '../forge'
import { schematicEntries } from '../schema.drizzle'
import { verifySharePassword } from './shareAuth'

type ShareDb = PostgresJsDatabase<BuiltModuleSchema<MCSchematicStorageSchema>>

export function createShareAuthenticator(
  db: ShareDb
): (auth: Record<string, unknown>) => Promise<string | null> {
  return async auth => {
    const token = auth.token
    const password = auth.password

    if (typeof token !== 'string' || typeof password !== 'string') {
      return null
    }

    const [entry] = await db
      .select()
      .from(schematicEntries)
      .where(eq(schematicEntries.share_token, token))
      .limit(1)

    if (
      !entry ||
      !entry.share_password_hash ||
      !verifySharePassword(password, entry.share_password_hash)
    ) {
      return null
    }

    return token
  }
}
