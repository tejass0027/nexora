import { index, pgEnum, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/** Where each submission is in NEXORA's follow-up process. */
export const submissionStatus = pgEnum("submission_status", ["new", "reviewing", "contacted", "closed"]);
export const statusValues = submissionStatus.enumValues;
export type SubmissionStatus = (typeof statusValues)[number];

/** Columns every submission table shares (a function, so each table gets its own builders). */
const base = () => ({
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 20 }).notNull().unique(),
  status: submissionStatus("status").notNull().default("new"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const studentRegistrations = pgTable(
  "student_registrations",
  {
    ...base(),
    fullName: varchar("full_name", { length: 100 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    phone: varchar("phone", { length: 10 }).notNull(),
    city: varchar("city", { length: 80 }).notNull(),
    college: varchar("college", { length: 150 }).notNull(),
    course: varchar("course", { length: 40 }).notNull(),
    branch: varchar("branch", { length: 60 }).notNull(),
    yearOfStudy: varchar("year_of_study", { length: 40 }).notNull(),
    areaOfInterest: varchar("area_of_interest", { length: 60 }),
    preferredMode: varchar("preferred_mode", { length: 20 }).notNull(),
    preferredDuration: varchar("preferred_duration", { length: 20 }).notNull(),
    skills: text("skills"),
    goals: text("goals"),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
  },
  (t) => [
    index("student_created_idx").on(t.createdAt),
    index("student_status_idx").on(t.status),
    index("student_email_idx").on(t.email),
  ],
);

export const industryEnquiries = pgTable(
  "industry_enquiries",
  {
    ...base(),
    organisation: varchar("organisation", { length: 150 }).notNull(),
    contactName: varchar("contact_name", { length: 100 }).notNull(),
    designation: varchar("designation", { length: 100 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    phone: varchar("phone", { length: 10 }).notNull(),
    industryType: varchar("industry_type", { length: 40 }).notNull(),
    companySize: varchar("company_size", { length: 20 }).notNull(),
    location: varchar("location", { length: 120 }).notNull(),
    internCount: varchar("intern_count", { length: 10 }).notNull(),
    branches: text("branches").array().notNull(),
    roles: text("roles").notNull(),
    duration: varchar("duration", { length: 20 }).notNull(),
    mode: varchar("mode", { length: 20 }).notNull(),
    message: text("message"),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
  },
  (t) => [index("industry_created_idx").on(t.createdAt), index("industry_status_idx").on(t.status)],
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    ...base(),
    name: varchar("name", { length: 100 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    phone: varchar("phone", { length: 10 }),
    role: varchar("role", { length: 40 }).notNull(),
    subject: varchar("subject", { length: 150 }).notNull(),
    message: text("message").notNull(),
  },
  (t) => [index("contact_created_idx").on(t.createdAt), index("contact_status_idx").on(t.status)],
);
