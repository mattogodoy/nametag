-- AlterTable: additive only. Nullable link from a user account to the
-- Person record that represents that user ("me"). No columns are dropped
-- and no existing data is rewritten, so the previous image keeps working
-- against a database migrated by this version.
ALTER TABLE "users" ADD COLUMN     "selfPersonId" TEXT;

-- CreateIndex
CREATE INDEX "users_selfPersonId_idx" ON "users"("selfPersonId");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_selfPersonId_fkey" FOREIGN KEY ("selfPersonId") REFERENCES "people"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Backfill: link a user to their self person when there is exactly one
-- candidate, meaning a non-deleted person whose relationship-to-user type
-- is named SELF (case-insensitive). Users with zero or multiple candidates
-- are left unlinked on purpose; they can pick their self person in
-- Settings, and the application also resolves this lazily at read time.
UPDATE "users" AS u
SET "selfPersonId" = c.person_id
FROM (
  SELECT p."userId" AS user_id, MIN(p."id") AS person_id
  FROM "people" p
  JOIN "relationship_types" rt ON rt."id" = p."relationshipToUserId"
  WHERE p."deletedAt" IS NULL
    AND rt."deletedAt" IS NULL
    AND UPPER(rt."name") = 'SELF'
  GROUP BY p."userId"
  HAVING COUNT(*) = 1
) AS c
WHERE u."id" = c.user_id AND u."selfPersonId" IS NULL;
