import dotenv from 'dotenv'
import { z } from 'zod'

import { isProduction } from '@/shared/utils/server'

dotenv.config({})

const booleanSchema = z.enum(['true', 'false']).transform((value) => value === 'true')

const configSchema = z
  .object({
    ADMIN_PASSWORD: z.string(),
    AXIOM_TOKEN: z.string().optional(),
    AXIOM_DATASET: z.string().optional(),
    AXIOM_CLIENT_DATASET: z.string().optional(),
    DATABASE_URL: z.string(),
    DB_LOG_LEVEL: z.array(z.enum(['info', 'query', 'warn', 'error'])).default([]),
    DB_THRESHOLD: z.coerce.number().default(10),
    EMAIL_TOKEN_ADMISSION_HOURS: z.coerce.number(),
    EMAIL_TOKEN_BYTE_SIZE: z.coerce.number(),
    JWT_EXPIRED: z.string(),
    JWT_ISSUER: z.string(),
    JWT_REFRESH_EXPIRED: z.string().default('7d'),
    JWT_REFRESH_SECRET: z.string(),
    JWT_SECRET: z.string(),
    NO_REPLY_EMAIL: z.string(),
    NODE_ENV: z.string().default('development'),
    PORT: z.coerce.number().default(5000),
    RESEND_API_KEY: z.string(),
    SALT_ROUNDS: z.coerce.number(),
    WEB_APP_URL: z.string().url(),
    SENTRY_DSN: z.string().optional(),
    R2_ACCESS_KEY: z.string(),
    R2_SECRET_ACCESS_KEY: z.string(),
    R2_ACCOUNT_ID: z.string(),
    BUCKET_NAME: z.string(),
    DOWNLOAD_REPORT_EXPIRATION_DAYS: z.coerce.number(),
    MOCKS: booleanSchema.default('true'),
  })
  .refine(
    () => {
      if (isProduction()) {
        return (
          !!process.env['AXIOM_TOKEN'] &&
          !!process.env['AXIOM_DATASET'] &&
          !!process.env['AXIOM_CLIENT_DATASET']
        )
      }
      return true
    },
    {
      message: 'AXIOM_TOKEN, AXIOM_DATASET and AXIOM_CLIENT_DATASET are required for production',
    }
  )

const config = configSchema.safeParse(process.env)

if (!config.success) {
  // eslint-disable-next-line no-console
  console.error('❌ Invalid environment variables', config.error.flatten().fieldErrors)
  throw new Error('Invalid environment variables')
}

export const {
  ADMIN_PASSWORD,
  AXIOM_DATASET,
  AXIOM_CLIENT_DATASET,
  AXIOM_TOKEN,
  DATABASE_URL,
  DB_LOG_LEVEL,
  DB_THRESHOLD,
  EMAIL_TOKEN_ADMISSION_HOURS,
  EMAIL_TOKEN_BYTE_SIZE,
  JWT_EXPIRED,
  JWT_ISSUER,
  JWT_REFRESH_EXPIRED,
  JWT_REFRESH_SECRET,
  JWT_SECRET,
  NO_REPLY_EMAIL,
  NODE_ENV,
  PORT,
  RESEND_API_KEY,
  SALT_ROUNDS,
  WEB_APP_URL,
  R2_ACCESS_KEY,
  R2_SECRET_ACCESS_KEY,
  R2_ACCOUNT_ID,
  BUCKET_NAME,
  DOWNLOAD_REPORT_EXPIRATION_DAYS,
  MOCKS,
} = config.data
