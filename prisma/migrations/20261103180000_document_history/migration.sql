-- AlterTable
ALTER TABLE "Document" ADD COLUMN "archivedAt" TIMESTAMP(3),
ADD COLUMN "replacedById" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Document_replacedById_key" ON "Document"("replacedById");

-- CreateIndex
CREATE INDEX "Document_userId_archivedAt_idx" ON "Document"("userId", "archivedAt");

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_replacedById_fkey" FOREIGN KEY ("replacedById") REFERENCES "Document"("id") ON DELETE SET NULL ON UPDATE CASCADE;
