import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone"),
  email: text("email"),
  source: text("source").notNull(),
  bodyIssues: jsonb("body_issues").$type<string[]>(),
  goal: text("goal"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  level: text("level").notNull(),
  summary: text("summary").notNull(),
  coverUrl: text("cover_url"),
  priceCents: integer("price_cents"),
  durationWeeks: integer("duration_weeks"),
  targetAudience: text("target_audience"),
  contraindications: jsonb("contraindications").$type<string[]>(),
  published: boolean("published").default(true),
});

export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  courseId: integer("course_id")
    .references(() => courses.id)
    .notNull(),
  order: integer("order").notNull(),
  title: text("title").notNull(),
  videoUrl: text("video_url"),
  durationSec: integer("duration_sec"),
  notes: text("notes"),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
