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
-- Finally the legacy column is cleared everywhere; the application no
-- longer writes it, and the column itself is dropped in a later
-- release.
--
-- Idempotent: once converted, no relationshipToUserId values remain,
-- so re-running creates no self people, inserts no rows and clears
-- nothing.

-- Step 1: create and link a self person for users who need one.
WITH created AS (
  INSERT INTO "people" ("id", "userId", "name", "createdAt", "updatedAt")
  SELECT gen_random_uuid()::text, u."id", u."name", now(), now()
  FROM "users" AS u
  WHERE EXISTS (
    SELECT 1 FROM "people" AS p
    WHERE p."userId" = u."id" AND p."relationshipToUserId" IS NOT NULL
  )
  AND NOT EXISTS (
    SELECT 1 FROM "people" AS sp
    WHERE sp."id" = u."selfPersonId" AND sp."deletedAt" IS NULL
  )
  RETURNING "id", "userId"
)
UPDATE "users" AS u
SET "selfPersonId" = c."id"
FROM created AS c
WHERE u."id" = c."userId";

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

-- Step 3: clear the legacy column (converted values and the self
-- person's own value alike).
UPDATE "people" SET "relationshipToUserId" = NULL WHERE "relationshipToUserId" IS NOT NULL;
