import cors, { type CorsOptions } from 'cors'
import { PORT } from 'src/config'

import { isDevelopment } from '@/shared/utils/server'

const allowedOrigins = process.env['ALLOWED_ORIGINS']
  ? process.env['ALLOWED_ORIGINS'].split(',')
  : [`http://localhost:${PORT}`] // Default solo para desarrollo

const corsOptions: CorsOptions = {
  origin: (
    origin: string | undefined,
    callback: (error: Error | null, allow?: boolean) => void
  ) => {
    // Permitir solicitudes sin origin (como las de Postman o curl)
    if (!origin) {
      callback(null, true)

      return
    }

    // En desarrollo, permitir localhost
    if (isDevelopment() && origin.includes('localhost')) {
      callback(null, true)

      return
    }

    // Verificar si el origen está en la lista de permitidos
    if (allowedOrigins.includes(origin)) {
      callback(null, true)

      return
    }

    callback(new Error('Not allowed by CORS'))
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  exposedHeaders: ['Set-Cookie'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: true, // Permite enviar cookies
  maxAge: 86_400, // 24 horas
}

export const corsMiddleware = cors(corsOptions)
