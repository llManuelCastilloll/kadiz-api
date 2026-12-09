// disable totally eslint
/* eslint-disable */
import * as esbuild from 'esbuild'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProduction = process.env['NODE_ENV'] === 'production'

const config: esbuild.BuildOptions = {
  entryPoints: ['src/index.ts'],
  outfile: 'dist/index.js',
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'esm',

  sourcemap: !isProduction,
  minify: isProduction,

  resolveExtensions: ['.tsx', '.jsx', '.ts', '.js', '.json'],
  outExtension: {
    '.js': '.js',
  },
  jsx: 'transform',

  alias: {
    '@': path.resolve(__dirname, 'src'),
    db: path.resolve(__dirname, 'prisma'),
  },

  external: [
    '@prisma/client',
    'prisma',
    'bcrypt',
    'jsonwebtoken',
    'passport',
    'passport-jwt',
    'helmet',
    'cors',
    'express',
    'cookie-parser',
    'multer',
    'pino',
    'pino-http',
    'swagger-jsdoc',
    'swagger-ui-express',
    'yargs',
    'zod',
    'date-fns',
    'fast-csv',
    'chalk',
    'prisma-extension-soft-delete',
    '@paralleldrive/cuid2',
    'dotenv',
    'resend',
    '@sentry/node',
    '@axiomhq/pino',
    'exceljs',
    'fs-extra',
    '@aws-sdk/client-s3',
    '@aws-sdk/lib-storage',
    '@aws-sdk/s3-request-presigner',
    'msw',
    'close-with-grace',
    'react',
    'react-dom',
  ],

  logLevel: 'info',
  charset: 'utf8',
  treeShaking: true,
}

async function build() {
  try {
    console.log('🔨 Building with esbuild...')

    await esbuild.build(config)
    console.log('✅ Build completed successfully!')
  } catch (error) {
    console.error('❌ Build failed:', error)
    process.exit(1)
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  build()
}

export { build, config }
