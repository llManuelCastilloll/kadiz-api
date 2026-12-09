import { addHours, differenceInYears, format, parse } from 'date-fns'

export const isDatabaseDate = (x: unknown): x is Date => {
  return x instanceof Date || typeof x === 'string'
}

/**
 * Formats a date to a readable string.
 * @/param date - The date to format.
 * @/returns Formatted date string or null if invalid.
 */
export function readableDate(date: string | Date | null): string | null {
  if (!date) {
    return null
  }

  try {
    const dateObject = typeof date === 'string' ? new Date(date) : date

    return format(dateObject, 'yyyy-MM-dd - HH:mm a')
  } catch {
    return null
  }
}

/**
 * Converts a date string to a database-compatible Date object.
 * @/param dateString - The date string to parse (yyyy-MM-dd HH:mm:ss).
 * @/returns Date object or null if the string is invalid.
 */
export const toDatabaseDateTime = (dateString: string | null | undefined): Date | null => {
  if (!dateString) {
    return null
  }

  try {
    return parse(dateString, 'yyyy-MM-dd HH:mm:ss', new Date())
  } catch {
    return null
  }
}

export const toDatabaseDate = (dateString: string | null | undefined): Date | null => {
  if (!dateString) {
    return null
  }

  try {
    return parse(dateString, 'yyyy-MM-dd', new Date())
  } catch {
    return null
  }
}

export const calculateAge = (birthDate: string): number | null => {
  if (!birthDate) {
    return null
  }

  try {
    return differenceInYears(new Date(), new Date(birthDate))
  } catch {
    return null
  }
}

export const toDateString = (date: Date): string => {
  return format(date, 'yyyy-MM-dd HH:mm:ss')
}

export const getExpirationDate = (hours: number): Date => {
  return addHours(new Date(), hours)
}

export const minutesToMilliseconds = (minutes: number): number => {
  return minutes * 60 * 1000
}

export const hoursToSeconds = (hours: number): number => {
  return hours * 60 * 60
}

export const daysToSeconds = (days: number): number => {
  return days * 24 * 60 * 60
}
