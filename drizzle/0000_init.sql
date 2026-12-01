CREATE TYPE "public"."submission_status" AS ENUM('new', 'reviewing', 'contacted', 'closed');--> statement-breakpoint
CREATE TABLE "contact_messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"reference" varchar(20) NOT NULL,
	"status" "submission_status" DEFAULT 'new' NOT NULL,
	"admin_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" varchar(100) NOT NULL,
	"email" varchar(254) NOT NULL,
	"phone" varchar(10),
	"role" varchar(40) NOT NULL,
	"subject" varchar(150) NOT NULL,
	"message" text NOT NULL,
	CONSTRAINT "contact_messages_reference_unique" UNIQUE("reference")
);
--> statement-breakpoint
CREATE TABLE "industry_enquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"reference" varchar(20) NOT NULL,
	"status" "submission_status" DEFAULT 'new' NOT NULL,
	"admin_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"organisation" varchar(150) NOT NULL,
	"contact_name" varchar(100) NOT NULL,
	"designation" varchar(100) NOT NULL,
	"email" varchar(254) NOT NULL,
	"phone" varchar(10) NOT NULL,
	"industry_type" varchar(40) NOT NULL,
	"company_size" varchar(20) NOT NULL,
	"location" varchar(120) NOT NULL,
	"intern_count" varchar(10) NOT NULL,
	"branches" text[] NOT NULL,
	"roles" text NOT NULL,
	"duration" varchar(20) NOT NULL,
	"mode" varchar(20) NOT NULL,
	"message" text,
	"consent_at" timestamp with time zone NOT NULL,
	CONSTRAINT "industry_enquiries_reference_unique" UNIQUE("reference")
);
--> statement-breakpoint
CREATE TABLE "student_registrations" (
	"id" serial PRIMARY KEY NOT NULL,
	"reference" varchar(20) NOT NULL,
	"status" "submission_status" DEFAULT 'new' NOT NULL,
	"admin_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"full_name" varchar(100) NOT NULL,
	"email" varchar(254) NOT NULL,
	"phone" varchar(10) NOT NULL,
	"city" varchar(80) NOT NULL,
	"college" varchar(150) NOT NULL,
	"course" varchar(40) NOT NULL,
	"branch" varchar(60) NOT NULL,
	"year_of_study" varchar(40) NOT NULL,
	"area_of_interest" varchar(60),
	"preferred_mode" varchar(20) NOT NULL,
	"preferred_duration" varchar(20) NOT NULL,
	"skills" text,
	"goals" text,
	"consent_at" timestamp with time zone NOT NULL,
	CONSTRAINT "student_registrations_reference_unique" UNIQUE("reference")
);
--> statement-breakpoint
CREATE INDEX "contact_created_idx" ON "contact_messages" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "contact_status_idx" ON "contact_messages" USING btree ("status");--> statement-breakpoint
CREATE INDEX "industry_created_idx" ON "industry_enquiries" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "industry_status_idx" ON "industry_enquiries" USING btree ("status");--> statement-breakpoint
CREATE INDEX "student_created_idx" ON "student_registrations" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "student_status_idx" ON "student_registrations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "student_email_idx" ON "student_registrations" USING btree ("email");