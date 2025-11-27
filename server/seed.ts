import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { jobs, users, blogPosts } from "../shared/schema";
import { MemStorage } from "./storage";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required");
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

async function seed() {
  console.log("Starting database seed...");
  
  // Create admin user
  console.log("Creating admin user...");
  await db.insert(users).values({
    username: "mahatheersyed786@gmail.com",
    password: "786@Alha",
  }).onConflictDoNothing();
  
  // Get all blog posts from MemStorage
  console.log("Seeding blog posts...");
  const memStorage = new MemStorage();
  const allBlogs = await memStorage.getAllBlogPosts();
  
  // Insert blog posts into database
  for (const blog of allBlogs) {
    await db.insert(blogPosts).values({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      readTime: blog.readTime,
      author: blog.author,
    }).onConflictDoNothing();
  }
  
  console.log("Database seeded successfully!");
  console.log(`- Seeded ${allBlogs.length} blog posts`);
  console.log("- Created admin user");
  console.log("Note: Jobs must be uploaded manually through the admin panel.");
}

seed().catch(console.error);
