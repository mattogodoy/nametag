-- AlterTable
ALTER TABLE "custom_field_templates" ADD COLUMN "allowMultiple" BOOLEAN NOT NULL DEFAULT false;

-- Multi-select templates store one row per selected option
DROP INDEX "person_custom_field_values_personId_templateId_key";
CREATE UNIQUE INDEX "person_custom_field_values_personId_templateId_value_key" ON "person_custom_field_values"("personId", "templateId", "value");
