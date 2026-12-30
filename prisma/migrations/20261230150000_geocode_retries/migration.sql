-- AlterTable
ALTER TABLE "person_addresses" ADD COLUMN     "geocodeAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "geocodeRetryAt" TIMESTAMP(3),
ADD COLUMN     "geocodeSource" TEXT;

-- AlterTable
ALTER TABLE "geocode_cache" ADD COLUMN     "expiresAt" TIMESTAMP(3),
ADD COLUMN     "source" TEXT;
