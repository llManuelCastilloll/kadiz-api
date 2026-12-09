import { PrismaClient } from '@prisma/client';
import chalk from 'chalk';
import { createSoftDeleteExtension } from 'prisma-extension-soft-delete';

import { DATABASE_URL, DB_LOG_LEVEL, DB_THRESHOLD } from '@/config';
import logger from '@/lib/logger';
import  { singleton } from '@/lib/singleton';
import { invariantResponse } from '@/shared/types/utils';
import { isDevelopment, isTest } from '@/shared/utils/server';

type LogLevel = 'info' | 'query' | 'warn' | 'error'

export const getTestDatabaseUrl = (databaseUrl: string, workerId: string): string => {
  // based on a postgres connection string, return a new url with the database name replaced with 'test' using regex
  const regex = /postgres(?:ql)?:\/\/([^:]+):([^@]*)@([^:]+):(\d+)/
  const match = databaseUrl.match(regex)

  if(!match) {
    throw new Error('Invalid  database URL')
  }

  return `postgres://${match[1]}:${match[2]}@${match[3]}:${match[4]}/test_${workerId}`
}

export const buildPrismaClient = (databaseUrl: string) => {
    const logThreshold = isDevelopment() ? 0 : DB_THRESHOLD
    // Crear el cliente prisma con la extension de borrado suave
    const prismaClient = new PrismaClient({
        log: isDevelopment() ? [] : (DB_LOG_LEVEL as LogLevel[]),
        datasources: {
            db: {
                url: databaseUrl,
            },
        },
    })

    prismaClient.$on('query', (event) => {
        if(event.duration < logThreshold) {
            return
        }

        const color = ((): typeof chalk => {
            const ratio = event.duration / logThreshold
      
            if (ratio < 1.1) {
              return chalk.green
            }
      
            if (ratio < 1.2) {
              return chalk.blue
            }
      
            if (ratio < 1.3) {
              return chalk.yellow
            }
      
            if (ratio < 1.4) {
              return chalk.redBright
            }
      
            return chalk.red
          })()
      
        const dur = color(`${event.duration}ms`)
        logger.info(`prisma:query - ${dur} - ${event.query}`)
    })

    //Aplicar la extension de borrado suave
    prismaClient.$extends(
      createSoftDeleteExtension({
        models:{

        },
        defaultConfig: {
          field: 'deletedAt',
          createValue: (disabled) => (disabled ? new Date() : undefined),
          allowCompoundUniqueIndexWhere: true,
          allowToOneUpdates: true
        }
      })
    )

    void prismaClient.$connect()

    return prismaClient
}
let testPrismmaInstance: PrismaClient | null = null

export const prisma = singleton('prisma', () => {
  invariantResponse(
    !isTest(),
    'Prisma is not available in test enviroment use getPrisma() instead'
  )

  return buildPrismaClient(DATABASE_URL)
})

export const setTestPrismaInstance = (instance: PrismaClient) => {
  invariantResponse(isTest(), 'Cannot set test prisma instance in production')

  testPrismmaInstance = instance
}

export const clearTestPrismaInstance = () => {
  invariantResponse(isTest(), 'Cannot clear test prisma instance in production')

  testPrismmaInstance = null
}

export const getPrisma = (): PrismaClient => {
  if( isTest() && testPrismmaInstance ) {
    return prisma
  }
}