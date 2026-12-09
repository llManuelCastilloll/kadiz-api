import type { CookieOptions, Response } from 'express'

import { isProduction } from '@/shared/utils/server'

const refreshTokenConfig: CookieOptions = {
  httpOnly: true,
  secure: isProduction() ? true : false,
  sameSite: isProduction() ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  domain: process.env['COOKIE_DOMAIN'] ?? undefined,
}

// Config for clearing cookies (excludes maxAge as it's deprecated in Express v5)
const clearRefreshTokenConfig: Omit<CookieOptions, 'maxAge'> = {
  httpOnly: true,
  secure: isProduction() ? true : false,
  sameSite: isProduction() ? 'none' : 'lax',
  domain: process.env['COOKIE_DOMAIN'] ?? undefined,
}

export const refreshTokenCookie = (response: Response, refreshToken: string): void => {
  response.cookie('refreshToken', refreshToken, refreshTokenConfig)
}

export const clearRefreshTokenCookie = (response: Response): void => {
  response.clearCookie('refreshToken', clearRefreshTokenConfig)
}
