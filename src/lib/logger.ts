import pino from 'pino'

import { AXIOM_DATASET, AXIOM_TOKEN } from '@/config'
import { isProduction, isTest } from '@/shared/utils/server'

const getLoggerConfig = () => {
  if (isTest()) {
    return { level: 'silent' }
  }

  const basePinoConfig: pino.LoggerOptions = {
    redact: {
      paths: [
        '*.password',
        '*.refreshToken',
        '*.token',
        '*.authorization',
        'req.headers.authorization',
        'req.body.password',
      ],
      censor: '[REDACTED]',
    },
  }

  // En producción, usar Axiom si está configurado
  if (isProduction()) {
    const axiomToken = AXIOM_TOKEN
    const axiomDataset = AXIOM_DATASET

    return {
      ...basePinoConfig,
      transport: {
        target: '@axiomhq/pino',
        options: {
          dataset: axiomDataset,
          token: axiomToken,
        },
      },
    }
  }

  // Desarrollo: usar pino-pretty
  return {
    ...basePinoConfig,
    transport: {
      target: 'pino-pretty',
      options: { colorize: true, translateTime: 'yyyy-mm-dd HH:MM:ss', ignore: 'pid,hostname' },
    },
  }
}

const logger = pino(getLoggerConfig())

export type Logger = ReturnType<typeof logger.child>

export default logger
