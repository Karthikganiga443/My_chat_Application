-- This is an auto-generated file relating to the incremental migration
-- of the database schema of the Prisma schema defined in src\prisma\schema.

-- Please do not modify this file directly.

BEGIN;

-- DropIndex
DROP INDEX IF EXISTS "users_githubId_key";

-- DropIndex
DROP INDEX IF EXISTS "users_twitterId_key";

-- AlterTable
ALTER TABLE "users" DROP COLUMN "githubId",
DROP COLUMN "twitterId";

COMMIT;
