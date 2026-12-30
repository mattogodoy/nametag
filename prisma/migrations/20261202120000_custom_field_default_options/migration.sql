-- AlterTable
ALTER TABLE "custom_field_templates" ADD COLUMN "defaultOptions" TEXT[] DEFAULT ARRAY[]::TEXT[];
