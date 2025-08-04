-- CreateTable
CREATE TABLE "public"."Statistics" (
    "id" SERIAL NOT NULL,
    "value" INTEGER NOT NULL,
    "date" TEXT NOT NULL,

    CONSTRAINT "Statistics_pkey" PRIMARY KEY ("id")
);
