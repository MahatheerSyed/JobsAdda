# Jobs Adda Freshers Job Portal

## Overview
Jobs Adda Freshers is a job portal web application designed to connect fresh graduates with off-campus hiring opportunities from leading companies. It provides job seekers with tools to browse, search, and filter job listings, while offering administrators a dedicated panel for managing job postings, blog posts, contact form submissions, and social media links. The platform features a Material Design-inspired UI, optimized for scannability and mobile-first access, and includes comprehensive legal and informational pages (Privacy Policy, Disclaimer, Terms & Conditions, About, Contact, Blog) to ensure compliance and provide valuable resources.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React 18+ and TypeScript, utilizing Vite for fast development and optimized builds. UI components are developed using Shadcn UI (New York style variant) based on Radix UI primitives, styled with Tailwind CSS and custom design tokens adhering to Material Design principles. State management is handled by TanStack Query for server state and local React state for UI interactions. Forms are managed with React Hook Form and validated using Zod schemas. Key pages include job listings, job details, About, Blog, Contact, legal pages, login, and an admin panel. Authentication is session-based, with protected routes for admin functionalities.

### Backend Architecture
The backend is an Express.js application written in TypeScript. It features a RESTful API under the `/api` prefix, with separate entry points for development (Vite integration) and production (serving static files). Request/response validation is performed using Zod schemas. Authentication middleware protects job mutation endpoints. The architecture uses a data layer abstraction (IStorage) currently implemented with in-memory storage (`MemStorage`) for seeded data, but is prepared for migration to a database-backed solution using Drizzle ORM.

### Data Storage
The application uses PostgreSQL with Drizzle ORM for data persistence. Database tables include `jobs` (28 job postings), `users` (admin accounts), `blog_posts` (blog articles), `contact_submissions` (contact form entries with status tracking), and `social_links` (social media URLs for WhatsApp, Telegram, YouTube, LinkedIn). All data persists across server restarts and deployments.

### Design System
The design system emphasizes typography using the Inter font family, a responsive container system with a mobile-first approach, and a semantic color system defined by CSS custom properties. Component patterns include elevation using box shadows, consistent spacing, and defined border radii, all contributing to a professional and cohesive user experience.

## External Dependencies

**UI & Styling**
- Radix UI: Headless, accessible UI primitives.
- Tailwind CSS: Utility-first CSS framework.
- shadcn/ui: Pre-built component templates.
- Lucide React: Icon library.
- class-variance-authority & clsx: Utilities for conditional className composition.

**Data Fetching & Forms**
- TanStack Query: Server state management and caching.
- React Hook Form: Form state and validation.
- Zod: Schema declaration and validation.
- @hookform/resolvers: Integrates Zod with React Hook Form.

**Session & Authentication**
- express-session: Server-side session management.
- passport, passport-local: Authentication middleware and local strategy.

**Database (Prepared)**
- Drizzle ORM: TypeScript ORM for SQL databases.
- @neondatabase/serverless: Serverless PostgreSQL driver for Neon.
- drizzle-zod: Generates Zod schemas from Drizzle tables.

**Development Tools**
- Vite: Build tool and dev server.
- esbuild: Fast JavaScript/TypeScript bundler.
- tsx: TypeScript execution for development.

**Utilities**
- date-fns: Date formatting and manipulation.
- nanoid: Unique ID generation.
- wouter: Lightweight routing library.
- cmdk: Command palette component.
- embla-carousel-react: Carousel/slider component.

**SEO & Compliance**
- Sitemap.xml: For search engine crawling.
- Robots.txt: Manages crawler access.
- Google AdSense Readiness: Includes comprehensive Privacy Policy, Disclaimer, Terms & Conditions, and Contact pages.

## Replit Environment Setup

### Development Environment
- **Node.js Version**: nodejs-20
- **Development Server**: Port 5000 (0.0.0.0:5000)
- **Vite Configuration**: allowedHosts: true (for Replit proxy compatibility)
- **Workflow**: `npm run dev` runs the development server with hot module replacement
- **Database**: PostgreSQL (DATABASE_URL available via environment variables)
- **Session Secret**: Managed via Replit secrets (SESSION_SECRET)

### Production Deployment
- **Deployment Type**: Autoscale (stateless web application)
- **Build Command**: `npm run build` (builds both frontend and backend)
- **Start Command**: `npm start` (runs production server)
- **Build Output**: 
  - Frontend: dist/public/ (static assets)
  - Backend: dist/index.js (bundled Express server)

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (auto-provisioned by Replit)
- `SESSION_SECRET`: Secret key for session management (stored as Replit secret)
- `NODE_ENV`: Set to 'production' or 'development' automatically
- `PORT`: Defaults to 5000 if not specified

### Recent Setup

**November 22, 2025 - Fresh GitHub Import & Complete Admin Fix**
- ✅ Imported GitHub repository from zip file
- ✅ Installed Node.js 20 runtime
- ✅ Installed all npm dependencies (561 packages)
- ✅ Vite already configured for Replit (host: 0.0.0.0:5000, allowedHosts: true)
- ✅ Created PostgreSQL database using Drizzle migrations (npm run db:push)
- ✅ Created ALL database tables: jobs, users, blog_posts, contact_submissions, social_links
- ✅ Seeded database with initial data (28 jobs, 3 blog posts, admin user)
- ✅ Configured development workflow: "Start application" running on port 5000 with webview
- ✅ Configured deployment settings: autoscale with npm build and npm start
- ✅ **FIXED**: Admin authentication - Added `credentials: "include"` to all fetch requests
  - LoginPage.tsx: Login request now includes credentials
  - ProtectedRoute.tsx: Auth check includes credentials
  - Header.tsx: Auth check and logout include credentials
  - ContactPage.tsx: Contact form submission includes credentials
  - BlogPage.tsx & BlogPostPage.tsx: Blog fetching includes credentials
- ✅ **FIXED**: Public/Private visibility toggles for jobs and blogs working properly
  - Backend PATCH endpoints responding correctly with 200 status codes
  - Optimistic UI updates working with React Query mutations
  - Database updates persisting correctly
- ✅ **ADDED**: Enhanced error logging for contact submissions and social links endpoints
- ✅ Verified all database tables exist and are queryable
- ✅ Environment variables configured (DATABASE_URL and SESSION_SECRET available)
- ✅ All UI components rendering properly
- ✅ Search and filter functionality operational
- ✅ **All admin features working properly** - authentication, job/blog management, visibility toggles

**Previous Setup (November 21, 2025)**
- Enhanced AdminPanel with 4 tabs: Jobs, Blogs, Contact Submissions, Social Links
- Added contact form submission system with status tracking
- Implemented social links management (WhatsApp, Telegram, YouTube, LinkedIn)
- Fixed job/blog deletion errors by removing .returning() from delete operations

### Current State & Production Readiness

**Development Status**: ✅ Fully Functional
- Development server running on port 5000
- Hot module replacement working via Vite
- All 28 job postings loading correctly from PostgreSQL database
- UI components rendering properly
- Search and filter functionality operational
- Database-backed storage ensures data persistence

**Production Status**: ✅ Ready for Deployment
- Build process verified and working (`npm run build` successfully creates production bundle)
- Deployment configured for autoscale hosting
- **PostgreSQL database integration COMPLETED**:
  - DbStorage class implemented using Drizzle ORM
  - Database tables: jobs, users, blog_posts, contact_submissions, social_links
  - Initial data seeded (28 jobs, 3 blog posts, admin user)
  - All CRUD operations persist across server restarts
  - Contact form submissions stored with status tracking (unread/read/responded)
  - Social links management for WhatsApp, Telegram, YouTube, LinkedIn
  
**Database Migration Completed (November 21, 2025)**:
1. ✅ Implemented database-backed storage using Drizzle ORM (DbStorage class)
2. ✅ Ran database migrations: `npm run db:push`
3. ✅ Seeded database with initial data from MemStorage
4. ✅ Updated storage implementation to use DbStorage when DATABASE_URL is available
5. ✅ Verified data persistence across server restarts
6. ✅ System automatically uses DbStorage in production, MemStorage for local dev without DB

**PostgreSQL Integration** (Active):
- Schema defined in `shared/schema.ts` for jobs, users, and blog_posts tables
- Drizzle ORM configuration in `drizzle.config.ts`
- DATABASE_URL environment variable configured
- DbStorage class in `server/storage.ts` handles all database operations
- Seed script available in `server/seed.ts` for re-seeding if needed

## Alternative Deployment: Netlify

The application is now also configured for deployment to Netlify:

### Netlify Configuration
- `netlify.toml`: Build and deployment settings
- `netlify/functions/api.ts`: Serverless function for backend API routes
- `client/public/_redirects`: Client-side routing configuration
- See `NETLIFY_DEPLOYMENT.md` for complete deployment instructions

### Netlify Deployment Features
- **Frontend**: Static hosting with global CDN
- **Backend**: Serverless functions (auto-scaling)
- **Free tier**: 100GB bandwidth, 300 build minutes/month
- **Continuous deployment**: Auto-deploy from Git repository

### To Deploy to Netlify

**Current Status**: Configuration files are in place but the application is **NOT production-ready** on Netlify due to:
- Sessions don't persist in serverless functions (admin login won't work)
- In-memory data storage resets on each function invocation
- Database migration and JWT auth required for production use

**For Development/Testing on Netlify** (view-only mode):
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect repository to Netlify dashboard
3. Set environment variables (SESSION_SECRET, NODE_ENV)
4. Deploy - frontend and job listings will work, admin features will not

**For Production on Netlify** (fully functional):
1. Complete database migration to PostgreSQL
2. Implement JWT-based authentication (replace session-based auth)
3. Update `server/routes.ts` to use database storage
4. See `NETLIFY_DEPLOYMENT.md` for detailed instructions