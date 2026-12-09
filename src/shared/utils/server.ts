import type { Request } from 'express'

const NODE_ENV = process.env['NODE_ENV'] ?? 'development'

export function isProduction(): boolean {
  return NODE_ENV === 'production'
}

export function isDevelopment(): boolean {
  return NODE_ENV === 'development'
}

export function isTest(): boolean {
  return NODE_ENV === 'test'
}

export function getServerUrl(request: Request): string {
  const protocol = isProduction() ? 'https' : 'http'
  const host = request.get('host')
  const port = request.get('port')
  return `${protocol}://${host}${port ? `:${port}` : ''}`
}
