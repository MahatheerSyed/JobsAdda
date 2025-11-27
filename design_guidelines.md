# Design Guidelines: Jobs Adda Freshers Job Portal

## Design Approach
**Selected System:** Material Design with modern job board optimizations
**Rationale:** Information-dense job listings require clear hierarchy, efficient scanning, and familiar patterns that reduce cognitive load for job seekers.

## Core Design Principles
1. **Scannability First:** Users need to quickly evaluate multiple job postings
2. **Information Hierarchy:** Company, role, date, and CTA must be instantly recognizable
3. **Clean & Professional:** Build trust with recruiters and candidates
4. **Mobile-Priority:** Most job seekers browse on mobile devices

---

## Typography

**Font Stack:** Inter (via Google Fonts CDN)
- **Headlines/Company Names:** 1.25rem (20px), font-semibold
- **Job Titles:** 1.125rem (18px), font-medium
- **Body/Descriptions:** 0.875rem (14px), font-normal
- **Metadata (dates, locations):** 0.8125rem (13px), font-normal
- **CTAs:** 0.875rem (14px), font-medium

---

## Layout System

**Container Strategy:**
- Full-width header/navigation: `w-full`
- Content container: `max-w-7xl mx-auto px-4`
- Job detail pages: `max-w-4xl mx-auto px-4`

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Card padding: `p-6`
- Section spacing: `py-12` mobile, `py-16` desktop
- Grid gaps: `gap-6`
- Element spacing: `space-y-4` for vertical stacks

**Grid Layouts:**
- Job cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Filters sidebar: Two-column layout on desktop (sidebar + content)
- Mobile: Single column, collapsible filters

---

## Component Library

### Navigation Header
- Sticky position with subtle shadow
- Logo left, search bar center (desktop), navigation right
- Mobile: Logo left, hamburger menu right, search bar below
- Height: `h-16`
- Include: "Latest Jobs", "Categories", "Companies", "About", "Contact"

### Job Card (Primary Component)
**Structure:**
- Rounded corners: `rounded-lg`
- Border: `border border-gray-200`
- Padding: `p-6`
- Hover state: subtle elevation with `shadow-md` transition

**Content Hierarchy:**
1. Company logo placeholder (48x48px, rounded)
2. Job title (bold, prominent)
3. Company name
4. Location, job type (remote/onsite), experience level
5. Date posted (top-right corner, smaller text)
6. "Apply Now" CTA button (full-width at bottom)

**Badge Elements:**
- Job type badges: `px-3 py-1 rounded-full text-xs`
- "New" indicator for jobs posted within 24 hours

### Search & Filter Panel
**Desktop:** Fixed sidebar (w-64) with:
- Search input with icon
- Filter sections: Company, Location, Job Type, Experience, Date Posted
- Each filter collapsible with checkboxes
- "Clear All Filters" link at bottom

**Mobile:** Slide-out drawer triggered by filter icon, overlay background

### Job Detail Page
**Layout:**
- Breadcrumb navigation at top
- Company header section: logo, company name, "Apply Now" sticky CTA
- Job information grid: Role, Location, Experience, Salary (if available), Posted Date
- Full job description with proper text formatting
- Requirements section with bullet points
- How to Apply section
- Sticky "Apply Now" button at bottom (mobile)

### Pagination
- Centered pagination controls
- "Load More" button OR numbered pagination
- Display: "Showing 1-20 of 500 jobs"

### Admin Panel Components
- Data table with sortable columns
- Inline edit/delete actions
- Form inputs for creating/editing jobs with validation states
- Rich text editor for job descriptions
- Image upload for company logos

---

## Interactive Elements

### Buttons
**Primary CTA ("Apply Now"):**
- Rounded: `rounded-md`
- Padding: `px-6 py-3`
- Full-width on mobile, auto-width on desktop
- Slight scale on hover: `transform hover:scale-105 transition-transform`

**Secondary buttons (filters, navigation):**
- Outlined style with hover fill
- Smaller padding: `px-4 py-2`

### Form Inputs
- Search bar with icon (Heroicons: magnifying glass)
- Rounded: `rounded-lg`
- Padding: `px-4 py-3`
- Focus ring for accessibility

### Icons
**Library:** Heroicons (via CDN)
- Search, filter, location, calendar, briefcase, chevron icons
- Size: 20px for inline, 24px for standalone

---

## Images

**Company Logos:**
- Placeholder squares: 48x48px in cards, 80x80px in detail pages
- Rounded corners or circular for polish
- Default placeholder if logo unavailable

**Hero Section (Homepage):**
- **No large hero image** - prioritize job listings immediately
- Compact header with tagline and search bar only
- Keep above-the-fold height minimal (250px max) to show job cards immediately

---

## Page-Specific Layouts

### Homepage
1. Compact search hero (h-48): centered search bar with tagline
2. Filter + Job grid layout begins immediately below
3. "Latest Jobs" heading
4. 3-column job card grid (responsive)
5. Pagination/Load More at bottom

### Job Detail Page
1. Breadcrumb
2. Company header card with logo and primary CTA
3. Job metadata grid (2 columns on desktop)
4. Description section with generous line-height (1.7)
5. Related jobs carousel at bottom

### Admin Panel
- Sidebar navigation (fixed)
- Main content area with data tables
- Create/Edit job forms in modal or dedicated page

---

## Accessibility Standards
- ARIA labels for all interactive elements
- Keyboard navigation for filters and cards
- Focus indicators on all inputs
- Sufficient contrast ratios throughout
- Alt text for company logos

---

This design creates a professional, efficient job portal optimized for rapid job discovery while maintaining visual polish and brand credibility.