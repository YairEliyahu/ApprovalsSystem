-- AlterTable
ALTER TABLE "ShareLink" ADD COLUMN "followsPermits" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "ShareLink" ALTER COLUMN "expiresAt" DROP NOT NULL;
