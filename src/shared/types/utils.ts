// eslint-disable-next-line unicorn/prevent-abbreviations
import type { User } from '@prisma/client'
import { z } from 'zod'

import type { ErrorCode } from '@/shared/enums/error-codes.enum'

export type ResponseIdType = { id: string }

export type CounterTuple<T> = [T[], number]

export type PaginationResult<T> = Promise<CounterTuple<T>>

export type DeepReadonly<T> = T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T

export const forceCast = <T>(value: unknown): T => {
  return value as T
}

export const isDefined = <T>(value: T): value is Exclude<T, undefined | null> => {
  return value !== undefined && value !== null
}

export function assertIsDefined<T>(value: T, message?: string): asserts value is NonNullable<T> {
  if (value === undefined || value === null) {
    throw new Error(message ?? `Expected ${String(value)} to be defined`)
  }
}

export function invariantResponse(
  condition: any,
  message?: string,
  errorClass: new (message: string, code?: ErrorCode, errors?: unknown[]) => Error = Error,
  code?: ErrorCode
): asserts condition {
  if (!condition) {
    throw new errorClass(message ?? `Invariant condition failed ${String(condition)}`, code)
  }
}

export function assertIsAuthenticated(user: User | undefined): asserts user is NonNullable<User> {
  if (!user) {
    throw new Error('User is not authenticated')
  }
}

// Generic enum object type that extracts values from a const object
export type EnumObject<T> = T extends Record<string, infer V> ? V : never

// Helper function to create Zod schemas for object-based enums
export const createEnumSchema = <T extends Record<string, string>>(
  enumObject: T
): z.ZodEnum<[T[keyof T], ...T[keyof T][]]> => {
  const values = Object.values(enumObject)

  // TypeScript requires at least one element for the tuple type
  if (values.length === 0) {
    throw new Error('Enum object must have at least one value')
  }

  return z.enum(values as [T[keyof T], ...T[keyof T][]])
}
