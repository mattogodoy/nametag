-- CreateEnum
CREATE TYPE "RelationshipLineType" AS ENUM ('SOLID', 'DOTTED', 'DASHED');

-- AlterTable
ALTER TABLE "relationship_types" ADD COLUMN     "lineType" "RelationshipLineType";
