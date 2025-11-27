# Netlify Deployment Guide

## ⚠️ IMPORTANT: Current Limitations

**The current configuration will only deploy the FRONTEND successfully to Netlify.**

- ✅ **What Works**: Job listings page, search/filter, all public pages (view-only)
- ❌ **What Doesn't Work**: Admin login, adding/editing/deleting jobs, blog management

**Why**: The backend uses session-based authentication and in-memory storage, which are incompatible with Netlify's serverless architecture. Each serverless function invocation is stateless, so sessions and data are lost immediately.

**To deploy a fully functional application on Netlify**, you must first:
1. Migrate to PostgreSQL database (instead of in-memory storage)
2. Implement JWT-based authentication (instead of session-based auth)
3. See "Making It Production-Ready" section below

---

This guide explains how to deploy the Jobs Adda Freshers job portal to Netlify.

## Prerequisites

1. A Netlify account (sign up at https://www.netlify.com)
2. Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
3. **Understanding**: Only the frontend will work until database and auth are refactored

## Deployment Steps

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Connect Your Repository**
   - Log in to your Netlify account
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider and select your repository
   - Authorize Netlify to access your repository

2. **Configure Build Settings**
   - Netlify should auto-detect the settings from `netlify.toml`, but verify:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist/public`
     - **Functions directory**: `netlify/functions`

3. **Set Environment Variables**
   - In the Netlify dashboard, go to Site settings → Environment variables
   - Add the following variables:
     - `SESSION_SECRET`: A secure random string for session management
     - `NODE_ENV`: Set to `production`
     - `DATABASE_URL`: PostgreSQL connection string (if using database)

4. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy your application
   - You'll get a unique Netlify URL (e.g., `your-app-name.netlify.app`)

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize Netlify Site**
   ```bash
   netlify init
   ```
   - Follow the prompts to connect to an existing site or create a new one

4. **Set Environment Variables**
   ```bash
   netlify env:set SESSION_SECRET "your-secret-key-here"
   netlify env:set NODE_ENV "production"
   ```

5. **Deploy**
   ```bash
   netlify deploy --prod
   ```

## Architecture on Netlify

### Current Deployment (View-Only Mode)

1. **Frontend (Static Files)** - ✅ Fully Functional
   - React app built with Vite
   - Served from `dist/public/`
   - Fast global CDN delivery
   - All public pages work perfectly

2. **Backend (Serverless Functions)** - ❌ Not Functional
   - Serverless function exists at `netlify/functions/api.ts`
   - **However**: Uses incompatible session-based auth and in-memory storage
   - **Result**: Admin endpoints return errors, data resets on each invocation
   - **Status**: Non-functional until refactored for stateless operation

3. **Client-Side Routing** - ✅ Fully Functional
   - All non-API routes redirect to `index.html`
   - React Router handles navigation

## Important Limitations

### ⚠️ Current Setup is NOT Production-Ready

The current Netlify configuration has significant limitations that prevent it from working properly in production:

#### 1. **Session Management Will Not Work**
- Serverless functions are stateless - each invocation starts fresh
- In-memory sessions are lost between function calls
- **Admin login will fail** after the first request
- **Required Fix**: Implement JWT-based authentication or use database-backed sessions

#### 2. **Data Will Not Persist**
- In-memory storage (MemStorage) is wiped on every function invocation
- Job postings will reset to the 28 seeded jobs on each cold start
- Any jobs added through admin panel will be lost immediately
- **Required Fix**: Migrate to PostgreSQL or another persistent database

#### 3. **What Currently Works**
- ✅ Frontend deployment (React app) - fully functional
- ✅ Viewing job listings (from seeded data)
- ✅ Search and filter functionality
- ✅ All public-facing pages
- ❌ Admin login (sessions don't persist)
- ❌ Adding/editing/deleting jobs (data doesn't persist)
- ❌ Blog posts management

### Making It Production-Ready

To deploy to production on Netlify, you MUST complete these steps:

1. **Migrate to PostgreSQL Database**
   ```bash
   # Set up database (Neon, Supabase, or Railway recommended)
   # Add DATABASE_URL to Netlify environment variables
   # Run migrations
   npm run db:push
   # Update server/routes.ts to use database instead of MemStorage
   ```

2. **Replace Session-Based Auth with JWT**
   - Sessions don't work in serverless environments
   - Implement JWT token-based authentication
   - Or use database-backed sessions with PostgreSQL

3. **Test Thoroughly**
   - Test admin login functionality
   - Test adding/editing jobs
   - Verify data persists between deployments

### Custom Domain
1. Go to Site settings → Domain management in Netlify dashboard
2. Click "Add custom domain"
3. Follow the instructions to configure your DNS

### Continuous Deployment
- Netlify automatically deploys when you push to your main branch
- Configure deploy contexts in `netlify.toml` if needed
- Preview deployments are created for pull requests

## Troubleshooting

### Build Fails
- Check build logs in Netlify dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### API Routes Not Working
- Verify `_redirects` file is in `client/public/`
- Check that API routes start with `/api/`
- Review function logs in Netlify dashboard

### Session Issues
- Verify `SESSION_SECRET` is set in environment variables
- Note: Serverless functions are stateless; consider alternative auth methods

## Monitoring

- View deployment status and logs in Netlify dashboard
- Access function logs under Functions tab
- Set up error tracking (Sentry, LogRocket, etc.) for production

## Cost

Netlify offers a generous free tier:
- 100GB bandwidth/month
- 300 build minutes/month
- Automatic HTTPS
- Instant rollbacks

For higher traffic, upgrade to a paid plan.

## Next Steps

1. Set up a custom domain
2. Enable HTTPS (automatic with Netlify)
3. Configure PostgreSQL database for data persistence
4. Set up monitoring and analytics
5. Add CI/CD workflows for automated testing

## Support

For issues specific to Netlify, check:
- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Support Forums](https://answers.netlify.com/)
- [Netlify Status Page](https://www.netlifystatus.com/)
