import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage, DbStorage } from "./storage";
import { insertJobSchema, insertBlogPostSchema, insertContactSubmissionSchema, insertSocialLinkSchema } from "@shared/schema";
import type { Job, BlogPost } from "@shared/schema";
import { z } from "zod";

// Helper function to safely convert dates to ISO strings
function safeDateToISO(date: any): string {
  try {
    if (!date) return new Date().toISOString();
    if (typeof date === 'string') return date.includes('T') ? date : new Date(date).toISOString();
    if (date instanceof Date) return date.toISOString();
    return new Date(date).toISOString();
  } catch {
    return new Date().toISOString();
  }
}

function serializeJob(job: any): any {
  return {
    ...job,
    postedDate: safeDateToISO(job.postedDate),
    updatedAt: safeDateToISO(job.updatedAt),
  };
}

function serializeBlog(blog: any): any {
  return {
    ...blog,
    postedDate: safeDateToISO(blog.postedDate),
    updatedAt: safeDateToISO(blog.updatedAt),
  };
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Authentication required" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize database storage if using DbStorage
  if (storage instanceof DbStorage) {
    await storage.initialize();
  }
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const ALLOWED_ADMIN_EMAIL = "mahatheersyed786@gmail.com";
      const ALLOWED_ADMIN_PASSWORD = "786@Alha";
      
      if (username !== ALLOWED_ADMIN_EMAIL || password !== ALLOWED_ADMIN_PASSWORD) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const user = await storage.getUserByUsername(username);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      
      res.json({ 
        success: true,
        user: { id: user.id, username: user.username }
      });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/check", async (req, res) => {
    if (req.session.userId) {
      const user = await storage.getUser(req.session.userId);
      if (user) {
        return res.json({ 
          isAuthenticated: true,
          user: { id: user.id, username: user.username }
        });
      }
    }
    res.json({ isAuthenticated: false });
  });

  // Get all jobs
  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await storage.getAllJobs();
      // Only show public jobs to non-authenticated users
      const isAuthenticated = !!req.session.userId;
      const filteredJobs = isAuthenticated ? jobs : jobs.filter(j => j.isPublic !== "false");
      res.json(filteredJobs.map(serializeJob) as any);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      res.status(500).json({ error: "Failed to fetch jobs" });
    }
  });

  // Get single job by ID
  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(req.params.id);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      // Check if job is public or user is authenticated
      const isAuthenticated = !!req.session.userId;
      if (!isAuthenticated && job.isPublic === "false") {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(serializeJob(job) as any);
    } catch (error) {
      console.error("Error fetching job:", error);
      res.status(500).json({ error: "Failed to fetch job" });
    }
  });

  // Create new job (protected route)
  app.post("/api/jobs", requireAuth, async (req, res) => {
    try {
      const validatedData = insertJobSchema.parse(req.body);
      const job = await storage.createJob(validatedData);
      res.status(201).json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid job data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create job" });
    }
  });

  // Update existing job (protected route)
  app.patch("/api/jobs/:id", requireAuth, async (req, res) => {
    try {
      const validatedData = insertJobSchema.parse(req.body);
      const job = await storage.updateJob(req.params.id, validatedData);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid job data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update job" });
    }
  });

  // Update job visibility only (protected route)
  app.patch("/api/jobs/:id/visibility", requireAuth, async (req, res) => {
    try {
      const { isPublic } = req.body;
      if (typeof isPublic !== "string" || !["true", "false"].includes(isPublic)) {
        return res.status(400).json({ error: "isPublic must be 'true' or 'false'" });
      }
      const job = await storage.updateJobVisibility(req.params.id, isPublic);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ error: "Failed to update job visibility" });
    }
  });

  // Delete job (protected route)
  app.delete("/api/jobs/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteJob(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete job" });
    }
  });

  // Blog post routes
  // Get all blog posts
  app.get("/api/blogs", async (req, res) => {
    try {
      const blogs = await storage.getAllBlogPosts();
      // Only show public blogs to non-authenticated users
      const isAuthenticated = !!req.session.userId;
      const filteredBlogs = isAuthenticated ? blogs : blogs.filter(b => b.isPublic !== "false");
      res.json(filteredBlogs.map(serializeBlog) as any);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  // Get single blog post by slug
  app.get("/api/blogs/:slug", async (req, res) => {
    try {
      const blog = await storage.getBlogPost(req.params.slug);
      if (!blog) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      // Check if blog is public or user is authenticated
      const isAuthenticated = !!req.session.userId;
      if (!isAuthenticated && blog.isPublic === "false") {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(serializeBlog(blog) as any);
    } catch (error) {
      console.error("Error fetching blog:", error);
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  // Create new blog post (protected route)
  app.post("/api/blogs", requireAuth, async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const blog = await storage.createBlogPost(validatedData);
      res.status(201).json(blog);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid blog post data", details: error.errors });
      }
      if (error instanceof Error && error.message === "DUPLICATE_SLUG") {
        return res.status(409).json({ error: "A blog post with this URL slug already exists" });
      }
      res.status(500).json({ error: "Failed to create blog post" });
    }
  });

  // Update blog post (protected route)
  app.patch("/api/blogs/:id", requireAuth, async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const blog = await storage.updateBlogPost(req.params.id, validatedData);
      if (!blog) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(blog);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid blog post data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update blog post" });
    }
  });

  // Update blog visibility only (protected route)
  app.patch("/api/blogs/:id/visibility", requireAuth, async (req, res) => {
    try {
      const { isPublic } = req.body;
      if (typeof isPublic !== "string" || !["true", "false"].includes(isPublic)) {
        return res.status(400).json({ error: "isPublic must be 'true' or 'false'" });
      }
      const blog = await storage.updateBlogVisibility(req.params.id, isPublic);
      if (!blog) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(blog);
    } catch (error) {
      res.status(500).json({ error: "Failed to update blog visibility" });
    }
  });

  // Delete blog post (protected route)
  app.delete("/api/blogs/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteBlogPost(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete blog post" });
    }
  });

  // Contact submission routes
  // Get all contact submissions (protected route)
  app.get("/api/contact-submissions", requireAuth, async (_req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({ error: "Failed to fetch contact submissions" });
    }
  });

  // Create contact submission (public route)
  app.post("/api/contact-submissions", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.status(201).json({ success: true, message: "Your message has been received. We'll get back to you soon!" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid submission data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to submit contact form" });
    }
  });

  // Update contact submission status (protected route)
  app.patch("/api/contact-submissions/:id/status", requireAuth, async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const submission = await storage.updateContactSubmissionStatus(req.params.id, status);
      if (!submission) {
        return res.status(404).json({ error: "Contact submission not found" });
      }
      res.json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to update contact submission status" });
    }
  });

  // Delete contact submission (protected route)
  app.delete("/api/contact-submissions/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteContactSubmission(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Contact submission not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete contact submission" });
    }
  });

  // Social link routes
  // Get all social links (public route)
  app.get("/api/social-links", async (_req, res) => {
    try {
      const links = await storage.getAllSocialLinks();
      res.json(links);
    } catch (error) {
      console.error("Error fetching social links:", error);
      res.status(500).json({ error: "Failed to fetch social links" });
    }
  });

  // Create or update social link (protected route)
  app.post("/api/social-links", requireAuth, async (req, res) => {
    try {
      const validatedData = insertSocialLinkSchema.parse(req.body);
      const link = await storage.createOrUpdateSocialLink(validatedData);
      res.status(201).json(link);
    } catch (error) {
      console.error("Error saving social link:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid social link data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to save social link" });
    }
  });

  // Delete social link (protected route)
  app.delete("/api/social-links/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteSocialLink(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Social link not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete social link" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
