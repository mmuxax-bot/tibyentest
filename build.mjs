import { execSync } from 'node:child_process';

const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL || process.env.POSTGRES_URL_NON_POOLING || process.env.DATABASE_PRISMA_URL;
if (databaseUrl) {
  process.env.DATABASE_URL = databaseUrl;
  console.log('Database URL detected. Running Prisma generate, db push and seed.');
  execSync('npx prisma generate', { stdio: 'inherit', env: process.env });
  execSync('npx prisma db push --skip-generate', { stdio: 'inherit', env: process.env });
  execSync('npx prisma db seed', { stdio: 'inherit', env: process.env });
} else {
  // Build the Next.js app without a database. Runtime APIs will report a clear
  // configuration error instead of crashing with Prisma P1012.
  process.env.DATABASE_URL = 'postgresql://build:build@localhost:5432/tibyan_build?schema=public';
  console.log('No database URL found. Building UI/API bundle only. Connect PostgreSQL before login.');
  execSync('npx prisma generate', { stdio: 'inherit', env: process.env });
}
execSync('npx next build', { stdio: 'inherit', env: process.env });
