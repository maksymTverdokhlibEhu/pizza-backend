CREATE TABLE "shipments" (
	"id" serial PRIMARY KEY NOT NULL,
	"warehouse" text NOT NULL,
	"ingredient_id" text NOT NULL,
	"units" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
