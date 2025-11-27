import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  jobTitle: text("job_title").notNull(),
  location: text("location").notNull(),
  jobType: text("job_type").notNull(), // remote, onsite, hybrid
  experienceLevel: text("experience_level").notNull(), // fresher, 0-1 years, 1-3 years, etc.
  salary: text("salary"), // optional
  description: text("description").notNull(),
  requirements: text("requirements").notNull(),
  howToApply: text("how_to_apply").notNull(),
  applyUrl: text("apply_url").notNull(),
  companyLogo: text("company_logo"), // optional URL
  jobImage: text("job_image"), // optional job posting image (base64)
  externalLinks: text("external_links"), // optional JSON string for WhatsApp, YouTube, Telegram, etc.
  recommendedJobIds: text("recommended_job_ids"), // optional JSON string of recommended job IDs
  recommendedBlogIds: text("recommended_blog_ids"), // optional JSON string of recommended blog IDs
  isPublic: text("is_public").notNull().default("true"), // true or false as text
  postedDate: timestamp("posted_date").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  postedDate: true,
  updatedAt: true,
});

export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

// Keep user schema for potential future admin authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Blog posts schema
export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  readTime: text("read_time").notNull(),
  author: text("author").notNull().default("Jobs Adda Team"),
  isPublic: text("is_public").notNull().default("true"), // true or false as text
  postedDate: timestamp("posted_date").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  postedDate: true,
  updatedAt: true,
});

export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;

// Contact submissions schema
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
  status: text("status").notNull().default("unread"), // unread, read, responded
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  submittedAt: true,
  status: true,
});

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

// Social links schema
export const socialLinks = pgTable("social_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  platform: text("platform").notNull().unique(), // whatsapp, telegram, youtube, linkedin, twitter, etc.
  url: text("url").notNull(),
  displayName: text("display_name"),
  isActive: text("is_active").notNull().default("true"), // true or false as text
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertSocialLinkSchema = createInsertSchema(socialLinks).omit({
  id: true,
  updatedAt: true,
});

export type InsertSocialLink = z.infer<typeof insertSocialLinkSchema>;
export type SocialLink = typeof socialLinks.$inferSelect;
