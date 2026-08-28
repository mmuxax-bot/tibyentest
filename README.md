# TİBYAN Akademiyası v13 — Vercel Database/Login Fix

Bu versiya Vercel-də PostgreSQL üçün `DATABASE_URL`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL`, `POSTGRES_URL_NON_POOLING` və `DATABASE_PRISMA_URL` dəyişənlərini tanıyır.

## Real login üçün vacib
ZIP təkbaşına uzaq PostgreSQL serveri yarada bilməz. Vercel layihəsinə PostgreSQL Storage/Database qoşulmalıdır. Qoşulduqdan sonra build avtomatik olaraq Prisma schema-nı `db push` edir və demo istifadəçiləri seed edir.

## Demo
Admin: `admin@tibyan.local` / `123456`
Teacher: `teacher@tibyan.local` / `123456`
Student: `T0001` / `123456`

Production-da demo şifrələrini dəyişin.

## Vercel
1. Storage-dan PostgreSQL yaradın (və ya Neon/Supabase/Railway connection string əlavə edin).
2. Connection variable-ın Production/Preview/Development mühitlərində aktiv olduğuna əmin olun.
3. `AUTH_SECRET` əlavə edin.
4. Redeploy edin.
5. `/api/health` açaraq `{"ok":true,"database":"connected"}` cavabını yoxlayın.

## Build
`npm run build` → database varsa generate + db push + seed, database yoxdursa UI build edilir.
