-- CreateTable
CREATE TABLE "User" (
    "id" TEXT PRIMARY KEY,
    "email" TEXT NOT NULL UNIQUE,
    "plan" TEXT NOT NULL DEFAULT 'starter',
    "credits" INTEGER NOT NULL DEFAULT 5,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Screening" (
    "id" TEXT PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL,
    "timeLimit" INTEGER NOT NULL,
    "taskTitle" TEXT NOT NULL,
    "taskBody" TEXT NOT NULL,
    "signals" JSONB NOT NULL,
    "failures" JSONB NOT NULL,
    "candidateLink" TEXT NOT NULL,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Screening_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE
);

CREATE TABLE "Candidate" (
    "id" TEXT PRIMARY KEY,
    "screeningId" TEXT NOT NULL,
    "userId" TEXT,
    "email" TEXT,
    "submission" TEXT,
    "timeTaken" INTEGER,
    "score" INTEGER,
    "metrics" JSONB,
    "strengths" JSONB,
    "weaknesses" JSONB,
    "recommendation" TEXT,
    "submittedAt" TIMESTAMP WITH TIME ZONE,
    CONSTRAINT "Candidate_screeningId_fkey" FOREIGN KEY ("screeningId") REFERENCES "Screening" ("id") ON DELETE CASCADE,
    CONSTRAINT "Candidate_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id")
);

CREATE INDEX "Candidate_screeningId_idx" ON "Candidate" ("screeningId");
CREATE INDEX "Candidate_userId_idx" ON "Candidate" ("userId");
CREATE INDEX "Screening_userId_idx" ON "Screening" ("userId");
