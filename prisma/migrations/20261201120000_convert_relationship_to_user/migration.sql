-- Convert Person.relationshipToUserId into ordinary Relationship rows
-- (issue #71, real unification).
--
-- For every user, the self person is the already-linked
-- users.selfPersonId when it points at a live person; otherwise, when
-- the user still has people carrying a relationshipToUserId value, a
-- new self Person named after the user record is created and linked.
-- Every relationshipToUserId value then becomes a pair of Relationship
-- rows between the person and the self person: the primary row runs
-- from the person to the self person with the stored type, exactly
-- the direction the value always described, and the inverse row runs
-- back with the type's inverse, matching how the application stores
-- every other relationship. Rows that already exist are skipped.
-- Finally the legacy column is cleared for the values that were
-- converted; the application no longer writes it, and the column
-- itself is dropped in a later release. Values whose relationship
-- type is soft-deleted are not converted (the row could not be typed)
-- and are left in the column on purpose: restoring the type from the
-- trash brings the value back, and the later column drop is what
-- finally removes whatever is left.
--
-- Idempotent: re-running creates no self people, inserts no rows and
-- clears nothing further.

-- Step 1: create and link a self person for users who need one.
-- A DO block on purpose: the sync_stamp trigger on people updates the
-- users row (syncSeq) for every inserted person, so an INSERT into
-- people and an UPDATE of users in one statement fail with "tuple to
-- be updated was already modified". Inside the block each command
-- runs on its own, which keeps the two apart.
DO $$
DECLARE
  r RECORD;
  new_id TEXT;
BEGIN
  FOR r IN
    SELECT u."id" AS user_id, u."name" AS user_name
    FROM "users" AS u
    WHERE EXISTS (
      SELECT 1 FROM "people" AS p
      WHERE p."userId" = u."id" AND p."relationshipToUserId" IS NOT NULL
    )
    AND NOT EXISTS (
      SELECT 1 FROM "people" AS sp
      WHERE sp."id" = u."selfPersonId" AND sp."deletedAt" IS NULL
    )
  LOOP
    new_id := gen_random_uuid()::text;
    INSERT INTO "people" ("id", "userId", "name", "createdAt", "updatedAt")
    VALUES (new_id, r.user_id, r.user_name, now(), now());
    UPDATE "users" SET "selfPersonId" = new_id WHERE "id" = r.user_id;
  END LOOP;
END $$;

-- Step 2a: primary rows (person -> self person, stored type).
INSERT INTO "relationships" ("id", "personId", "relatedPersonId", "relationshipTypeId", "createdAt", "updatedAt")
SELECT gen_random_uuid()::text, p."id", u."selfPersonId", p."relationshipToUserId", now(), now()
FROM "people" AS p
JOIN "users" AS u ON u."id" = p."userId"
JOIN "people" AS sp ON sp."id" = u."selfPersonId" AND sp."deletedAt" IS NULL
JOIN "relationship_types" AS rt ON rt."id" = p."relationshipToUserId" AND rt."deletedAt" IS NULL
WHERE p."relationshipToUserId" IS NOT NULL
  AND p."id" <> u."selfPersonId"
  AND NOT EXISTS (
    SELECT 1 FROM "relationships" AS r
    WHERE r."personId" = p."id"
      AND r."relatedPersonId" = u."selfPersonId"
      AND r."relationshipTypeId" = p."relationshipToUserId"
      AND r."deletedAt" IS NULL
  );

-- Step 2b: inverse rows (self person -> person, inverse type).
INSERT INTO "relationships" ("id", "personId", "relatedPersonId", "relationshipTypeId", "createdAt", "updatedAt")
SELECT gen_random_uuid()::text, u."selfPersonId", p."id", COALESCE(rt."inverseId", p."relationshipToUserId"), now(), now()
FROM "people" AS p
JOIN "users" AS u ON u."id" = p."userId"
JOIN "people" AS sp ON sp."id" = u."selfPersonId" AND sp."deletedAt" IS NULL
JOIN "relationship_types" AS rt ON rt."id" = p."relationshipToUserId" AND rt."deletedAt" IS NULL
WHERE p."relationshipToUserId" IS NOT NULL
  AND p."id" <> u."selfPersonId"
  AND NOT EXISTS (
    SELECT 1 FROM "relationships" AS r
    WHERE r."personId" = u."selfPersonId"
      AND r."relatedPersonId" = p."id"
      AND r."relationshipTypeId" = COALESCE(rt."inverseId", p."relationshipToUserId")
      AND r."deletedAt" IS NULL
  );

-- Step 3: clear the legacy column, but only for values that were
-- converted above (their type is live), for the self person's own
-- value (a person cannot be related to themself), and for values
-- whose relationship type is gone completely. A value whose type is
-- only soft-deleted stays in the column: restoring the type from the
-- trash would have brought the value back before this migration, so
-- clearing it here would destroy it for good. Whatever remains is
-- removed by the column drop in a later release.
UPDATE "people" AS p SET "relationshipToUserId" = NULL
WHERE p."relationshipToUserId" IS NOT NULL
  AND (
    EXISTS (
      SELECT 1 FROM "users" AS u
      WHERE u."id" = p."userId" AND u."selfPersonId" = p."id"
    )
    OR EXISTS (
      SELECT 1 FROM "relationship_types" AS rt
      WHERE rt."id" = p."relationshipToUserId" AND rt."deletedAt" IS NULL
    )
    OR NOT EXISTS (
      SELECT 1 FROM "relationship_types" AS rt
      WHERE rt."id" = p."relationshipToUserId"
    )
  );
