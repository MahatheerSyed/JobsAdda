import { type User, type InsertUser, type Job, type InsertJob, type BlogPost, type InsertBlogPost, type ContactSubmission, type InsertContactSubmission, type SocialLink, type InsertSocialLink, users, jobs, blogPosts, contactSubmissions, socialLinks } from "@shared/schema";
import { randomUUID } from "crypto";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Job methods
  getAllJobs(): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, job: InsertJob): Promise<Job | undefined>;
  updateJobVisibility(id: string, isPublic: string): Promise<Job | undefined>;
  deleteJob(id: string): Promise<boolean>;

  // Blog post methods
  getAllBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, blogPost: InsertBlogPost): Promise<BlogPost | undefined>;
  updateBlogVisibility(id: string, isPublic: string): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;

  // Contact submission methods
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmission(id: string): Promise<ContactSubmission | undefined>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  updateContactSubmissionStatus(id: string, status: string): Promise<ContactSubmission | undefined>;
  deleteContactSubmission(id: string): Promise<boolean>;

  // Social link methods
  getAllSocialLinks(): Promise<SocialLink[]>;
  getSocialLink(id: string): Promise<SocialLink | undefined>;
  createOrUpdateSocialLink(link: InsertSocialLink): Promise<SocialLink>;
  deleteSocialLink(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private jobs: Map<string, Job>;
  private blogPosts: Map<string, BlogPost>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private socialLinks: Map<string, SocialLink>;

  constructor() {
    this.users = new Map();
    this.jobs = new Map();
    this.blogPosts = new Map();
    this.contactSubmissions = new Map();
    this.socialLinks = new Map();
    this.seedAdminUser();
    this.seedJobs();
    this.seedBlogPosts();
  }

  private seedAdminUser() {
    const adminId = randomUUID();
    const admin: User = {
      id: adminId,
      username: "mahatheersyed786@gmail.com",
      password: "786@Alha",
    };
    this.users.set(adminId, admin);
  }

  private seedJobs() {
    const sampleJobs: InsertJob[] = [
      {
        companyName: "Google",
        jobTitle: "Software Engineer - Graduate",
        location: "Bangalore, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹18-25 LPA",
        description: "Google is hiring fresh graduates for Software Engineer positions. Join one of the world's most innovative companies and work on products used by billions of people worldwide. You'll be working with cutting-edge technologies and solving complex problems at scale.",
        requirements: "• Bachelor's or Master's degree in Computer Science or related field\n• Strong knowledge of data structures and algorithms\n• Proficiency in at least one programming language (Java, Python, C++, or Go)\n• Good problem-solving skills\n• Excellent communication abilities",
        howToApply: "Click on the 'Apply Now' button below to submit your application through Google's career portal. Make sure to upload your resume and fill out all required information.",
        applyUrl: "https://careers.google.com/",
        companyLogo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png",
      },
      {
        companyName: "Amazon",
        jobTitle: "Software Development Engineer",
        location: "Hyderabad, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹15-20 LPA",
        description: "Amazon is looking for talented Software Development Engineers to join our team. You'll work on innovative projects that impact millions of customers worldwide, building scalable systems and services.",
        requirements: "• Bachelor's degree in Computer Science or equivalent\n• Strong programming skills in Java, C++, or Python\n• Understanding of computer science fundamentals\n• Problem-solving and analytical skills\n• Ability to work in a fast-paced environment",
        howToApply: "Apply through Amazon's jobs portal by clicking the Apply Now button. Complete the online application and submit your resume.",
        applyUrl: "https://www.amazon.jobs/",
      },
      {
        companyName: "Microsoft",
        jobTitle: "Software Engineer",
        location: "Remote",
        jobType: "remote",
        experienceLevel: "fresher",
        salary: "₹16-22 LPA",
        description: "Microsoft is hiring Software Engineers for various teams. Work on cloud technologies, AI, and products that empower billions of users worldwide. This is a remote opportunity for talented freshers.",
        requirements: "• Bachelor's or Master's degree in Computer Science\n• Strong coding skills in C#, Java, or Python\n• Knowledge of cloud technologies is a plus\n• Team player with good communication skills\n• Passion for technology and innovation",
        howToApply: "Submit your application through Microsoft Careers portal. Include your resume and cover letter highlighting your skills and interests.",
        applyUrl: "https://careers.microsoft.com/",
      },
      {
        companyName: "Infosys",
        jobTitle: "Systems Engineer",
        location: "Pune, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹3.5-4.5 LPA",
        description: "Infosys is conducting off-campus hiring for Systems Engineer role. Join our global team and work on diverse projects across various industries. Get trained in latest technologies and build your career.",
        requirements: "• Bachelor's degree in any stream (BE/B.Tech/MCA)\n• Good academic record\n• Basic programming knowledge\n• Willingness to learn new technologies\n• Good communication skills",
        howToApply: "Register on Infosys careers portal and complete the online assessment. Shortlisted candidates will be contacted for further rounds.",
        applyUrl: "https://www.infosys.com/careers/",
      },
      {
        companyName: "Wipro",
        jobTitle: "Project Engineer",
        location: "Bangalore, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.5 LPA",
        description: "Wipro is hiring Project Engineers for its various business units. Work on enterprise projects and gain exposure to different domains and technologies.",
        requirements: "• BE/B.Tech/MCA in relevant discipline\n• Good academic performance (above 60%)\n• No active backlogs\n• Basic technical skills\n• Team collaboration abilities",
        howToApply: "Apply through Wipro's official recruitment portal. Complete all sections of the application form and upload necessary documents.",
        applyUrl: "https://careers.wipro.com/",
      },
      {
        companyName: "TCS",
        jobTitle: "Assistant System Engineer",
        location: "Chennai, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.36 LPA",
        description: "TCS National Qualifier Test (NQT) for hiring Assistant System Engineers. Join India's largest IT services company and work on global projects.",
        requirements: "• Bachelor's degree from recognized university\n• Good academic record throughout\n• Basic programming and analytical skills\n• Flexibility to relocate\n• Team player",
        howToApply: "Register for TCS NQT exam and clear the assessment. Selected candidates will go through interview rounds.",
        applyUrl: "https://www.tcs.com/careers/",
      },
      {
        companyName: "Accenture",
        jobTitle: "Application Development Associate",
        location: "Multiple Locations",
        jobType: "hybrid",
        experienceLevel: "0-1 years",
        salary: "₹4.5 LPA",
        description: "Accenture is hiring Application Development Associates to work on cutting-edge technology projects for global clients.",
        requirements: "• Bachelor's or Master's degree in Computer Science/IT\n• Knowledge of programming languages\n• Good problem-solving abilities\n• Excellent communication skills\n• Willingness to learn and adapt",
        howToApply: "Apply online through Accenture's careers website. Upload your resume and complete the application process.",
        applyUrl: "https://www.accenture.com/careers/",
      },
      {
        companyName: "Cognizant",
        jobTitle: "Programmer Analyst Trainee",
        location: "Kolkata, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹4 LPA",
        description: "Cognizant GenC Next program for fresh graduates. Get trained in latest technologies and work on real-world projects. This is a comprehensive training program that includes classroom training, hands-on projects, and mentorship from industry experts.",
        requirements: "• BE/B.Tech/MCA/M.Sc in Computer Science or related field\n• No backlogs at the time of joining\n• Good communication skills\n• Analytical and problem-solving skills\n• Willingness to sign service agreement\n• Minimum 60% throughout academics",
        howToApply: "Step 1: Register on Cognizant careers portal\nStep 2: Complete the online assessment (Aptitude + Technical)\nStep 3: Clear the coding round\nStep 4: Attend technical and HR interviews\nDeadline: December 15, 2025",
        applyUrl: "https://careers.cognizant.com/",
        externalLinks: JSON.stringify([
          { type: "WhatsApp Group", url: "https://chat.whatsapp.com/cognizant2025" },
          { type: "Telegram Channel", url: "https://t.me/cognizantjobs" },
          { type: "YouTube Video", url: "https://www.youtube.com/watch?v=cognizant-prep" }
        ]),
      },
      {
        companyName: "HCL Technologies",
        jobTitle: "Graduate Engineer Trainee",
        location: "Noida, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.5-4 LPA",
        description: "HCL is hiring Graduate Engineer Trainees for various technology domains. Join our comprehensive training program and kickstart your career in IT. Work on enterprise-level projects for global Fortune 500 clients.",
        requirements: "• B.E/B.Tech/M.Tech/MCA from recognized university\n• 2024 or 2025 passouts eligible\n• Minimum 60% marks in 10th, 12th, and graduation\n• No active backlogs\n• Basic knowledge of programming (Java/Python/C++)\n• Good verbal and written communication skills",
        howToApply: "Step 1: Visit HCL careers website and register\nStep 2: Upload updated resume and academic documents\nStep 3: Clear online aptitude and technical assessment\nStep 4: Attend virtual/in-person interviews\nSelection Process: Online Test → Technical Interview → HR Interview\nDeadline: November 30, 2025",
        applyUrl: "https://www.hcltech.com/careers/",
      },
      {
        companyName: "Tech Mahindra",
        jobTitle: "Associate Software Engineer",
        location: "Pune, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹3.25-3.75 LPA",
        description: "Tech Mahindra is conducting off-campus drive for Associate Software Engineer positions. Be part of our digital transformation journey and work on cutting-edge technologies including Cloud, AI/ML, and IoT. Excellent learning opportunities and career growth.",
        requirements: "• BE/B.Tech in CS/IT/ECE or MCA\n• 2023, 2024, 2025 batch students eligible\n• Aggregate of 60% or above throughout academics\n• Maximum 2 years gap in education acceptable\n• Knowledge of at least one programming language\n• Strong analytical and problem-solving abilities\n• Flexible to work in rotational shifts",
        howToApply: "Application Process:\n1. Register on Tech Mahindra careers portal\n2. Fill application form with accurate details\n3. Complete online assessment (Aptitude + Technical + English)\n4. Shortlisted candidates will receive interview invitation\n5. Final selection after technical and HR rounds\nImportant: Application deadline is December 10, 2025\nResults will be announced within 2 weeks of interview",
        applyUrl: "https://www.techmahindra.com/careers/",
        externalLinks: JSON.stringify([
          { type: "Telegram Channel", url: "https://t.me/techmahindrajobs" },
          { type: "Preparation Guide", url: "https://example.com/tech-mahindra-prep" }
        ]),
      },
      {
        companyName: "Capgemini",
        jobTitle: "Analyst",
        location: "Mumbai, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹4 LPA",
        description: "Capgemini is hiring Analysts through off-campus recruitment. Join one of the world's leading consulting and technology services companies. Work with global clients across industries and gain exposure to diverse projects and technologies.",
        requirements: "• Bachelor's or Master's degree in Computer Science, IT, or related engineering field\n• 2024 and 2025 graduates preferred\n• Strong academic record - minimum 65% throughout\n• No standing arrears or backlogs\n• Proficiency in core computer science subjects\n• Knowledge of SDLC and Agile methodologies is a plus\n• Excellent communication and presentation skills\n• Ready to relocate anywhere in India",
        howToApply: "Complete Application Process:\n1. Visit Capgemini careers website\n2. Create profile and complete registration\n3. Upload resume (PDF format, max 2MB)\n4. Take online assessment covering aptitude, technical, and English\n5. Wait for shortlist notification via email\n6. Attend scheduled interviews (Technical + HR rounds)\n7. Document verification for selected candidates\nLast Date to Apply: December 5, 2025\nExpected Joining: January 2026",
        applyUrl: "https://www.capgemini.com/careers/",
      },
      {
        companyName: "LTIMindtree",
        jobTitle: "Software Engineer Trainee",
        location: "Bangalore, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.5 LPA",
        description: "LTIMindtree off-campus recruitment for Software Engineer Trainee role. Join the merged entity of L&T Infotech and Mindtree. Comprehensive training program with focus on full-stack development, cloud technologies, and modern software engineering practices.",
        requirements: "• B.E/B.Tech in Computer Science, IT, Electronics, or related streams\n• MCA graduates also eligible\n• 2024 and 2025 batch passouts\n• Minimum 60% aggregate in graduation and no current backlogs\n• Knowledge of programming fundamentals (C, C++, Java, or Python)\n• Understanding of data structures and algorithms\n• Good problem-solving and logical reasoning skills\n• Ability to work in team environment",
        howToApply: "Detailed Application Steps:\n1. Register on LTIMindtree recruitment portal\n2. Complete profile with educational and personal details\n3. Upload documents: Resume, 10th/12th marksheets, degree/provisional certificate\n4. Appear for online assessment:\n   - Quantitative Aptitude (30 mins)\n   - Logical Reasoning (20 mins)\n   - Technical MCQs (40 mins)\n   - Coding Round (2 problems, 45 mins)\n5. Qualified candidates invited for interview\n6. Selection: Technical Interview → Managerial Round → HR Discussion\nApplication Deadline: December 20, 2025\nTraining Start Date: February 2026",
        applyUrl: "https://www.ltimindtree.com/careers/",
        externalLinks: JSON.stringify([
          { type: "WhatsApp Updates", url: "https://chat.whatsapp.com/ltimindtree" },
          { type: "Interview Preparation", url: "https://www.youtube.com/ltimindtree-prep" }
        ]),
      },
      {
        companyName: "IBM India",
        jobTitle: "Application Developer",
        location: "Hyderabad, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹4.5-5.5 LPA",
        description: "IBM is hiring Application Developers through campus and off-campus channels. Work on enterprise applications, cloud solutions, and AI-powered systems. IBM offers excellent training, certification opportunities, and career progression in cutting-edge technologies.",
        requirements: "• Bachelor's degree in Computer Science, Information Technology, or related engineering field\n• Strong programming skills in Java, Python, or JavaScript\n• Understanding of web technologies (HTML, CSS, React/Angular)\n• Knowledge of databases (SQL/NoSQL)\n• Familiarity with version control systems (Git)\n• Problem-solving mindset and analytical thinking\n• Willingness to learn new technologies quickly\n• Good written and verbal communication in English",
        howToApply: "IBM Application Process:\n1. Visit IBM Careers India website\n2. Search for 'Application Developer - Entry Level' position\n3. Submit online application with resume\n4. Complete IBM assessment test (includes aptitude, technical, and coding)\n5. Shortlisted candidates will receive email for next rounds\n6. Interview stages: Technical screening → Coding interview → HR round\n7. Offer letter for selected candidates\nDeadline: December 8, 2025\nEligibility: 2024, 2025 graduates with no employment history",
        applyUrl: "https://www.ibm.com/careers/",
      },
      {
        companyName: "DXC Technology",
        jobTitle: "Graduate Trainee - Technology",
        location: "Chennai, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.6 LPA",
        description: "DXC Technology is conducting recruitment for Graduate Trainees in Technology domain. Get trained in enterprise IT services, cloud migration, application development, and digital transformation projects. Work with Fortune 500 global clients.",
        requirements: "• B.E/B.Tech/M.Tech in CSE, IT, ECE, or MCA\n• 2024 and 2025 passouts eligible to apply\n• Minimum 60% in 10th, 12th, and degree with no backlogs\n• Basic programming knowledge required\n• Understanding of OOPS concepts\n• Good analytical and logical reasoning skills\n• Effective communication abilities\n• No prior work experience required",
        howToApply: "Step-by-step Application Guide:\n1. Go to DXC Technology careers portal\n2. Create account using valid email ID\n3. Fill registration form completely\n4. Upload resume and academic transcripts\n5. Take online test:\n   - Quantitative Ability\n   - Verbal Ability\n   - Logical Reasoning\n   - Technical MCQs\n6. Coding assessment for qualified candidates\n7. Virtual/in-person interviews\nLast Date: November 28, 2025\nJoining: January 2026",
        applyUrl: "https://dxc.com/careers/",
        externalLinks: JSON.stringify([
          { type: "Preparation Resources", url: "https://www.youtube.com/dxc-preparation" }
        ]),
      },
      {
        companyName: "Mphasis",
        jobTitle: "Software Engineer",
        location: "Bangalore, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.6-4.2 LPA",
        description: "Mphasis is hiring Software Engineers for various technology projects. Join our next-generation services company and work on digital transformation, application development, and infrastructure services for global enterprises.",
        requirements: "• B.E/B.Tech in Computer Science, IT, or related engineering streams\n• MCA/M.Sc IT candidates also eligible\n• Freshers from 2024 and 2025 batches\n• Minimum 60% marks consistently in academics\n• Good understanding of programming concepts\n• Knowledge of any programming language (Java/Python/C++)\n• Strong problem-solving abilities\n• Team player with good interpersonal skills",
        howToApply: "Mphasis Recruitment Process:\n1. Register on Mphasis careers website\n2. Complete online application form\n3. Upload latest resume and mark sheets\n4. Participate in online assessment:\n   - Aptitude Test (Quant, Verbal, Logical)\n   - Technical Test (Programming, DBMS, OS, Networks)\n   - Coding Challenge\n5. Interview rounds for shortlisted candidates\n6. Final HR discussion and offer rollout\nApplication Window: Open until December 12, 2025\nExpected Onboarding: February 2026",
        applyUrl: "https://www.mphasis.com/home/careers.html",
      },
      {
        companyName: "Persistent Systems",
        jobTitle: "Software Engineer",
        location: "Pune, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹4-4.5 LPA",
        description: "Persistent Systems is looking for talented Software Engineers to join our product engineering and digital transformation teams. Work on innovative projects involving cloud, AI/ML, IoT, and modern web technologies. Great learning culture and growth opportunities.",
        requirements: "• Bachelor's or Master's degree in Computer Science, IT, or Electronics\n• 2024/2025 batch graduates eligible\n• Strong coding skills in any modern programming language\n• Knowledge of data structures and algorithms mandatory\n• Understanding of software development lifecycle\n• Familiarity with Agile/Scrum methodologies is a plus\n• Good academic record - minimum 65% throughout\n• Excellent communication and collaboration skills",
        howToApply: "How to Apply:\n1. Visit Persistent careers page\n2. Look for 'Software Engineer - Fresher' opening\n3. Click 'Apply Now' and create profile\n4. Fill all mandatory fields accurately\n5. Upload resume (Word/PDF format)\n6. Submit application\n\nSelection Process:\n• Online coding test (2 problems, 90 minutes)\n• Technical interview (DSA, programming, system design basics)\n• HR interview\n\nDeadline: December 18, 2025\nNote: Only shortlisted candidates will be contacted",
        applyUrl: "https://www.persistent.com/careers/",
      },
      {
        companyName: "Hexaware Technologies",
        jobTitle: "GET - Graduate Engineer Trainee",
        location: "Mumbai, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.3 LPA",
        description: "Hexaware Technologies GET program for engineering graduates. Comprehensive training in software development, testing, and IT infrastructure. Work on projects involving automation, cloud, data analytics, and digital workplace solutions.",
        requirements: "• B.E/B.Tech in any stream or MCA\n• 2024 and 2025 batch only\n• No current backlogs\n• Minimum 60% in graduation and 50% in 10th & 12th\n• Basic computer knowledge\n• Willing to relocate and work in shifts if required\n• Good communication skills in English\n• Readiness to sign bond agreement",
        howToApply: "Application Steps:\n1. Visit Hexaware recruitment portal\n2. Register with email and mobile number\n3. Complete registration form\n4. Upload educational documents and resume\n5. Appear for online assessment\n6. Attend interview if shortlisted\n\nSelection Stages:\n• Online Test (Aptitude, Technical, English)\n• Group Discussion (for shortlisted candidates)\n• Technical Interview\n• HR Interview\n\nApply by: December 1, 2025\nJoining Date: January 15, 2026",
        applyUrl: "https://hexaware.com/careers/",
      },
      {
        companyName: "Larsen & Toubro Infotech",
        jobTitle: "Software Engineer",
        location: "Multiple Locations",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.5-4 LPA",
        description: "L&T Infotech (LTI) is hiring Software Engineers across multiple locations in India. Join LTI's technology excellence program and work on diverse projects spanning banking, insurance, healthcare, and manufacturing domains. Excellent career growth and learning opportunities.",
        requirements: "• B.E/B.Tech/M.Tech in Computer Science, IT, Electronics, or related engineering\n• MCA graduates also welcome\n• 2024 and 2025 batch graduates\n• Minimum aggregate: 60% in graduation, 50% in 10th & 12th\n• No active backlogs at time of joining\n• Programming knowledge in C, C++, Java, or Python\n• Basic understanding of DBMS and OS concepts\n• Willing to work from office and relocate if needed",
        howToApply: "LTI Application Guide:\n1. Navigate to LTI careers website\n2. Search for 'Software Engineer - Fresher' role\n3. Click 'Apply' and fill registration form\n4. Provide educational details and upload documents\n5. Complete profile and submit application\n\nSelection Process:\n• Written Test: Aptitude + Technical MCQs + Coding (2 hours)\n• Technical Interview: Programming, DSA, DBMS, OS\n• HR Interview: Behavioral questions, salary discussion\n\nApplication Closes: December 10, 2025\nExpected Start Date: February 2026\nImportant: Keep documents ready - 10th, 12th, degree certificates, ID proof",
        applyUrl: "https://www.lntinfotech.com/careers/",
      },
      {
        companyName: "Nagarro",
        jobTitle: "Associate Engineer",
        location: "Gurgaon, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹4-5 LPA",
        description: "Nagarro is hiring Associate Engineers for product engineering and digital transformation projects. Work in a collaborative environment with global teams on cutting-edge technologies. Nagarro offers flexible work culture, continuous learning, and fast-track career growth for high performers.",
        requirements: "• B.E/B.Tech/M.E/M.Tech in Computer Science, IT, or related field\n• 2024 and 2025 graduates preferred\n• Strong fundamentals in programming and computer science\n• Hands-on coding experience in Java, Python, JavaScript, or C++\n• Knowledge of web technologies and frameworks\n• Understanding of Agile development practices\n• Problem-solving aptitude and learning agility\n• Good English communication (written and verbal)\n• Minimum 65% aggregate in graduation",
        howToApply: "Nagarro Application Process:\n1. Visit Nagarro careers portal (careers.nagarro.com)\n2. Search for 'Associate Engineer' position\n3. Create account or login if existing user\n4. Submit application with updated resume\n5. Appear for online coding assessment (HackerRank platform)\n   - 2-3 coding problems\n   - Time: 90 minutes\n   - Topics: Arrays, Strings, Sorting, Searching, Dynamic Programming\n6. Shortlisted candidates invited for technical interviews\n7. Multiple technical rounds + HR discussion\n\nDeadline: Rolling basis (apply early for better chances)\nNote: Nagarro has continuous hiring throughout the year",
        applyUrl: "https://www.nagarro.com/en/careers/",
        externalLinks: JSON.stringify([
          { type: "Interview Experience", url: "https://www.youtube.com/nagarro-interview" },
          { type: "Coding Preparation", url: "https://www.youtube.com/nagarro-coding" }
        ]),
      },
      {
        companyName: "Mindtree (Legacy)",
        jobTitle: "Digital Engineer",
        location: "Hyderabad, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.6 LPA",
        description: "Mindtree Digital Engineer program for fresh graduates. Focus on digital technologies including cloud computing, DevOps, mobile development, and modern web frameworks. Structured training program with industry certifications included.",
        requirements: "• B.E/B.Tech in CS/IT/ECE or MCA degree\n• 2024 and 2025 graduates eligible\n• Minimum 60% throughout academic career\n• No standing backlogs\n• Good programming skills in any language\n• Knowledge of SQL and database concepts\n• Analytical thinking and problem-solving skills\n• Team player with positive attitude\n• Willing to sign 2-year service agreement",
        howToApply: "Application Procedure:\n1. Go to Mindtree careers website\n2. Find 'Digital Engineer' job posting\n3. Register with valid credentials\n4. Upload resume and academic documents\n5. Take online assessment:\n   - Aptitude (45 mins)\n   - Technical (45 mins)\n   - Coding (2 problems, 60 mins)\n6. Interview process:\n   - Technical Interview Round 1\n   - Technical Interview Round 2\n   - HR Round\n\nLast Date: November 30, 2025\nJoining: January 2026\nTraining Duration: 3 months with stipend",
        applyUrl: "https://www.mindtree.com/careers/",
      },
      {
        companyName: "Zensar Technologies",
        jobTitle: "Trainee Software Engineer",
        location: "Pune, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.25 LPA",
        description: "Zensar Technologies is conducting off-campus recruitment for Trainee Software Engineer positions. Join our comprehensive training academy and work on digital and technology transformation projects. Good exposure to multiple domains and technologies.",
        requirements: "• Bachelor's degree in Computer Science, IT, Electronics, or related engineering\n• 2023, 2024, 2025 batch students can apply\n• Academic Criteria: Minimum 60% in degree, 50% in 10th & 12th\n• No backlogs permitted\n• Basic programming knowledge essential\n• Understanding of SDLC\n• Good logical and analytical abilities\n• Effective communication skills\n• Flexible to work in different shifts",
        howToApply: "Complete Application Guide:\n1. Access Zensar careers portal\n2. Create new candidate profile\n3. Fill personal and educational information\n4. Upload latest resume (PDF/DOC, max 2MB)\n5. Submit application form\n6. Check email for assessment link\n7. Complete online test (Aptitude + Technical + Coding)\n8. Attend interviews if shortlisted\n\nSelection Rounds:\n• Online Assessment\n• Technical Interview (Programming, DSA, Databases)\n• HR Interview\n\nApply Before: December 15, 2025\nTraining Starts: February 2026",
        applyUrl: "https://www.zensar.com/careers/",
      },
      {
        companyName: "Cyient",
        jobTitle: "Design Engineer - Software",
        location: "Hyderabad, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.8-4.2 LPA",
        description: "Cyient is hiring Design Engineers for software development roles. Work on engineering and technology solutions for aerospace, automotive, and industrial domains. Great opportunity to work on complex engineering problems and innovative solutions.",
        requirements: "• B.E/B.Tech in Computer Science, IT, Electronics, or Mechanical with programming background\n• 2024 and 2025 graduates\n• Strong programming fundamentals\n• Knowledge of C++, Java, or Python\n• Understanding of CAD/CAM tools is a plus\n• Good analytical and mathematical skills\n• Minimum 65% aggregate marks in graduation\n• Excellent communication in English\n• Ready to relocate to Hyderabad",
        howToApply: "Cyient Application Steps:\n1. Visit Cyient careers website (www.cyient.com/careers)\n2. Navigate to 'Current Openings' section\n3. Filter for 'Design Engineer - Software' role\n4. Click 'Apply Now'\n5. Register with email and create password\n6. Fill application form with accurate information\n7. Upload resume and mark sheets\n8. Submit application\n9. Track application status via email notifications\n\nRecruitment Process:\n• Online Test (Technical MCQs + Aptitude + Coding)\n• Technical Interview (2 rounds)\n• HR Interview\n• Document Verification\n\nApplication Deadline: December 5, 2025",
        applyUrl: "https://www.cyient.com/careers/",
      },
      {
        companyName: "Sonata Software",
        jobTitle: "Junior Software Developer",
        location: "Bangalore, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹3.5 LPA",
        description: "Sonata Software off-campus hiring for Junior Software Developers. Work on enterprise applications, cloud solutions, and digital transformation projects. Training provided in modern development frameworks and cloud technologies (AWS/Azure).",
        requirements: "• B.E/B.Tech/M.Tech in Computer Science, IT, or MCA\n• Fresh graduates from 2024 and 2025 batches\n• Minimum 60% in all semesters\n• Good knowledge of any programming language\n• Understanding of object-oriented programming\n• Basic knowledge of databases and SQL\n• Problem-solving skills and logical thinking\n• Good communication skills\n• No prior work experience",
        howToApply: "How to Apply for Sonata:\n1. Open Sonata Software careers page\n2. Look for 'Junior Software Developer' position\n3. Click 'Apply' button\n4. Fill registration form\n5. Upload CV and transcripts\n6. Complete application submission\n\nSelection Process:\n• Online Assessment (90 minutes)\n  - Quantitative Aptitude (30 questions)\n  - Logical Reasoning (20 questions)\n  - Technical MCQs (30 questions)\n  - Coding (2 problems)\n• Technical Interview\n• HR Round\n\nDeadline: December 8, 2025\nExpected Joining: January 2026",
        applyUrl: "https://www.sonata-software.com/careers/",
      },
      {
        companyName: "Oracle India",
        jobTitle: "Software Developer",
        location: "Bangalore, India",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "₹5.5-7 LPA",
        description: "Oracle is hiring Software Developers for various product teams. Work on world-class enterprise software products and cloud services. Excellent learning opportunities, competitive compensation, and great work culture. Oracle provides extensive training and certifications.",
        requirements: "• B.E/B.Tech/M.E/M.Tech in Computer Science or related field\n• Strong academic background - minimum 70% in graduation\n• Excellent programming skills in Java, C++, or Python\n• Strong understanding of data structures and algorithms\n• Knowledge of database concepts and SQL\n• Problem-solving abilities with competitive programming experience preferred\n• Good communication and teamwork skills\n• 2024 and 2025 graduates eligible\n• Computer Science background mandatory",
        howToApply: "Oracle Application Process:\n1. Visit Oracle careers website (oracle.com/careers)\n2. Search for 'Software Developer' or 'Member of Technical Staff' roles\n3. Filter location: India\n4. Click on relevant job posting\n5. Create Oracle careers account\n6. Submit detailed application with resume\n7. Wait for recruiter contact (only shortlisted candidates)\n\nInterview Rounds:\n• Online Coding Assessment (HackerRank - 2 hours)\n• Technical Interview Round 1 (DSA, Problem Solving)\n• Technical Interview Round 2 (System Design, Product Knowledge)\n• Managerial Round\n• HR Discussion\n\nNote: Oracle has high selection bar. Prepare thoroughly in DSA and problem-solving.\nRolling recruitment - apply as soon as possible",
        applyUrl: "https://www.oracle.com/careers/",
        externalLinks: JSON.stringify([
          { type: "Interview Tips", url: "https://www.youtube.com/oracle-interview-tips" }
        ]),
      },
      {
        companyName: "Adobe India",
        jobTitle: "Computer Scientist",
        location: "Noida, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹18-24 LPA",
        description: "Adobe is hiring Computer Scientists for its product engineering teams. Work on creative cloud products, document cloud, and experience cloud solutions used by millions worldwide. Challenging technical problems, innovative environment, and excellent compensation package.",
        requirements: "• B.E/B.Tech/M.E/M.Tech in Computer Science from premier institutes\n• Exceptional academic record - minimum 80% in graduation\n• Strong proficiency in C++, Java, or JavaScript\n• Deep understanding of data structures, algorithms, and system design\n• Experience with competitive programming is highly valued\n• Strong problem-solving and analytical skills\n• Excellent communication abilities\n• Passion for building great products\n• 2024 and 2025 graduates from top-tier colleges",
        howToApply: "Adobe Recruitment Process:\n1. Visit Adobe careers portal (adobe.com/careers)\n2. Search for 'Computer Scientist' positions\n3. Select India location\n4. Review job requirements carefully\n5. Apply online with detailed resume highlighting projects and achievements\n6. Wait for recruiter screening call\n\nInterview Process (4-5 rounds):\n• Online Coding Test (3-4 hard problems)\n• Technical Phone Screen\n• Onsite/Virtual Interviews:\n  - Data Structures & Algorithms (2-3 rounds)\n  - System Design Discussion\n  - Behavioral Interview\n• Offer discussion with HR\n\nPreparation Tips:\n• Practice extensively on LeetCode (Medium-Hard problems)\n• Study system design fundamentals\n• Be ready to explain your projects in detail\n\nNote: Highly competitive. Only exceptional candidates are selected.\nApplications accepted on rolling basis",
        applyUrl: "https://www.adobe.com/careers.html",
      },
      {
        companyName: "VMware India",
        jobTitle: "Member of Technical Staff",
        location: "Bangalore, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹12-16 LPA",
        description: "VMware is hiring talented engineers for Member of Technical Staff roles. Work on virtualization, cloud infrastructure, and enterprise software solutions. VMware offers great learning environment, work-life balance, and competitive compensation. Join a team of world-class engineers.",
        requirements: "• B.E/B.Tech/M.E/M.Tech in Computer Science, IT, or related field\n• Strong academic performance - minimum 75% in graduation\n• Excellent programming skills in C, C++, Java, or Python\n• Solid foundation in operating systems, networking, and distributed systems\n• Understanding of virtualization concepts is a plus\n• Strong problem-solving and debugging skills\n• Good communication and collaboration abilities\n• 2024 and 2025 graduates from recognized universities",
        howToApply: "VMware Application Guide:\n1. Go to VMware careers website (careers.vmware.com)\n2. Search for 'Member of Technical Staff' or 'R&D Engineer' roles\n3. Filter for India locations (Bangalore, Pune)\n4. Review job description and requirements\n5. Click 'Apply Now'\n6. Create candidate profile or login\n7. Upload resume highlighting relevant coursework and projects\n8. Submit application\n\nSelection Stages:\n• Resume Screening\n• Online Coding Assessment (2-3 problems, medium-hard difficulty)\n• Technical Interviews (3-4 rounds):\n  - Coding & DSA\n  - System Design & Architecture\n  - Domain Knowledge (OS, Networking)\n• HR Interview\n\nDeadline: Applications accepted year-round\nPro Tip: Highlight any experience with Linux, networking, or distributed systems",
        applyUrl: "https://careers.vmware.com/",
      },
      {
        companyName: "Mastercard Technology",
        jobTitle: "Software Engineer I",
        location: "Pune, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹8-11 LPA",
        description: "Mastercard is hiring Software Engineers for its technology center in Pune. Work on payment systems, fraud detection, security solutions, and digital banking platforms. Global exposure, innovative projects, and excellent career growth opportunities in fintech domain.",
        requirements: "• B.E/B.Tech/M.E/M.Tech in Computer Science, IT, or Electronics\n• Strong academic record - minimum 70% throughout\n• Proficiency in Java, Python, or modern programming languages\n• Knowledge of data structures, algorithms, and design patterns\n• Understanding of web technologies and RESTful APIs\n• Exposure to databases (SQL and NoSQL)\n• Good analytical and problem-solving skills\n• Team player with excellent communication\n• 2024 and 2025 graduates eligible",
        howToApply: "Mastercard Application Steps:\n1. Visit Mastercard careers portal (mastercard.com/careers)\n2. Search for 'Software Engineer' positions in India\n3. Select relevant job posting\n4. Click 'Apply'\n5. Create Mastercard careers account\n6. Fill application form with educational and personal details\n7. Upload updated resume\n8. Submit application\n9. Monitor email for updates\n\nInterview Process:\n• Online Assessment (Coding + MCQs - 120 minutes)\n• Technical Interview Round 1 (DSA, Problem Solving)\n• Technical Interview Round 2 (System Design, Domain Knowledge)\n• Behavioral Interview\n• HR Discussion\n\nApplication Timeline: Rolling recruitment\nExpected Joining: Within 2-3 months of offer\nBenefits: Health insurance, performance bonus, learning budget, hybrid work",
        applyUrl: "https://careers.mastercard.com/",
        externalLinks: JSON.stringify([
          { type: "Company Culture", url: "https://www.youtube.com/mastercard-culture" }
        ]),
      },
      {
        companyName: "SAP Labs India",
        jobTitle: "Developer Associate",
        location: "Bangalore, India",
        jobType: "hybrid",
        experienceLevel: "fresher",
        salary: "₹9-12 LPA",
        description: "SAP Labs India is hiring Developer Associates for various product development teams. Work on enterprise resource planning (ERP), business intelligence, cloud platforms, and AI-driven solutions. SAP offers structured learning path, global exposure, and excellent career progression.",
        requirements: "• B.E/B.Tech/M.E/M.Tech in Computer Science, IT, or related engineering\n• Outstanding academic credentials - minimum 75% in graduation\n• Strong programming skills in Java, JavaScript, Python, or ABAP\n• Good understanding of databases and data modeling\n• Knowledge of cloud platforms (preferably SAP BTP, AWS, or Azure)\n• Problem-solving aptitude and analytical thinking\n• Excellent communication skills (English - written and verbal)\n• Team collaboration and agile mindset\n• 2024 and 2025 graduates from premier institutions",
        howToApply: "SAP Labs Recruitment Process:\n1. Visit SAP careers website (sap.com/careers)\n2. Search for 'Developer Associate' or 'Young Professional' programs\n3. Select India location (Bangalore/Gurgaon)\n4. Review requirements carefully\n5. Submit application online with comprehensive resume\n6. Include academic projects, internships, and relevant skills\n\nSelection Rounds:\n• Online Test (Aptitude + Technical + Coding - 2.5 hours)\n• Technical Interview 1 (Programming, DSA, DBMS)\n• Technical Interview 2 (System Design, SAP Products)\n• HR Interview (Behavioral, Cultural Fit)\n\nImportant Dates:\n• Application Period: November-December 2025\n• Interviews: January-February 2026\n• Expected Joining: March-April 2026\n\nNote: SAP provides excellent onboarding, training, and mentorship programs",
        applyUrl: "https://www.sap.com/careers.html",
      },
    ];

    sampleJobs.forEach((jobData) => {
      const id = randomUUID();
      const job: Job = {
        ...jobData,
        id,
        salary: jobData.salary ?? null,
        companyLogo: jobData.companyLogo ?? null,
        externalLinks: jobData.externalLinks ?? null,
        postedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date within last 7 days
      };
      this.jobs.set(id, job);
    });
  }

  private seedBlogPosts() {
    const sampleBlogs: InsertBlogPost[] = [
      {
        title: "Complete Guide to Off-Campus Placements for 2025-2026",
        slug: "off-campus-placement-guide-2025",
        excerpt: "Everything you need to know about off-campus hiring drives, including how to find opportunities, prepare applications, and ace interviews.",
        content: `# Complete Guide to Off-Campus Placements for 2025-2026

## Introduction

Off-campus placements have become increasingly popular among fresh graduates who want to explore opportunities beyond their college placement drives. This comprehensive guide will help you navigate the off-campus hiring landscape and land your dream job.

## What are Off-Campus Placements?

Off-campus placements refer to job opportunities that companies offer directly to candidates without going through college placement cells. These drives are open to graduates from any college and are conducted throughout the year.

## Why Choose Off-Campus Placements?

1. **More Opportunities**: Not limited by your college's tie-ups
2. **Better Package**: Often competitive salaries
3. **Flexibility**: Apply anytime during the year
4. **Multiple Attempts**: No restriction on number of applications
5. **Choice**: Select companies that align with your interests

## How to Find Off-Campus Opportunities

### 1. Company Career Pages
Visit career pages of top companies directly. Most companies post openings for freshers regularly.

### 2. Job Portals
- Naukri.com
- LinkedIn Jobs
- Indeed
- Freshersworld
- Jobs Adda Freshers (our platform!)

### 3. Social Media
Follow companies on LinkedIn, join WhatsApp/Telegram groups dedicated to off-campus drives.

### 4. Networking
Connect with alumni, seniors, and recruiters on LinkedIn. Attend virtual career fairs.

## Application Process

### Step 1: Resume Preparation
Create an ATS-friendly resume highlighting:
- Academic achievements
- Technical skills
- Projects (personal and academic)
- Internships (if any)
- Certifications

### Step 2: Registration
Register on company portals with accurate details. Keep these documents ready:
- Updated resume
- 10th, 12th, and degree mark sheets
- ID proof
- Passport-size photograph

### Step 3: Online Assessment
Most companies conduct:
- Aptitude tests (Quant, Logical, Verbal)
- Technical MCQs
- Coding challenges

**Preparation Tips:**
- Practice on platforms like IndiaBix, PrepInsta, GeeksforGeeks
- Solve previous year questions
- Time yourself during practice

### Step 4: Interviews

**Technical Interview:**
- Core CS subjects (DS, Algo, DBMS, OS, Networks)
- Programming questions
- Project discussion
- Problem-solving

**HR Interview:**
- Tell me about yourself
- Why this company?
- Strengths and weaknesses
- Career goals
- Salary expectations

## Top Companies Conducting Off-Campus Drives 2025

1. TCS (TCS NQT)
2. Wipro (Wipro NLTH)
3. Infosys (Off-campus)
4. Cognizant (GenC)
5. Accenture
6. Capgemini
7. Tech Mahindra
8. HCL Technologies
9. LTIMindtree
10. IBM India

## Important Tips

1. **Stay Updated**: Follow company pages and job portals regularly
2. **Be Genuine**: Don't exaggerate in resume or interviews
3. **Practice**: Mock interviews and coding practice are crucial
4. **Time Management**: Balance preparation with applications
5. **Don't Give Up**: Rejections are part of the process
6. **Verify Before Applying**: Avoid fake job postings

## Common Mistakes to Avoid

- Applying without meeting eligibility criteria
- Typos and errors in resume
- Missing application deadlines
- Poor preparation for online tests
- Lack of knowledge about the company
- Weak communication skills

## Conclusion

Off-campus placements offer tremendous opportunities for fresh graduates. With proper preparation, consistent effort, and the right strategy, you can successfully land your desired job. Stay focused, keep learning, and don't lose hope!

Good luck with your job search!`,
        category: "Career Guide",
        readTime: "10 min read",
        author: "Jobs Adda Team",
      },
      {
        title: "How to Crack TCS NQT: Complete Preparation Strategy",
        slug: "tcs-nqt-preparation-guide",
        excerpt: "Detailed breakdown of TCS National Qualifier Test pattern, syllabus, preparation tips, and recommended resources for freshers.",
        content: `# How to Crack TCS NQT: Complete Preparation Strategy

## About TCS NQT

TCS National Qualifier Test (NQT) is a national-level competitive exam conducted by Tata Consultancy Services for hiring fresh graduates. Clearing TCS NQT opens doors to job opportunities at TCS and other IT companies.

## Exam Pattern

### Sections and Time Duration

1. **Numerical Ability** (26 questions - 40 minutes)
2. **Verbal Ability** (24 questions - 30 minutes)
3. **Reasoning Ability** (30 questions - 40 minutes)
4. **Coding** (2 questions - 25 minutes each)

**Total Duration:** 3 hours (180 minutes)

**Scoring:**
- Each correct answer: +1 mark
- Negative marking: -0.25 for wrong answers

## Detailed Syllabus

### Numerical Ability
- Number System
- Percentages
- Profit & Loss
- Time & Work
- Time, Speed & Distance
- Averages
- Ratio & Proportion
- Simple & Compound Interest
- Probability
- Permutation & Combination
- Data Interpretation

### Verbal Ability
- Reading Comprehension
- Sentence Completion
- Synonyms & Antonyms
- Error Spotting
- Fill in the Blanks
- Para Jumbles
- Idioms & Phrases

### Reasoning Ability
- Series Completion
- Analogies
- Classifications
- Coding-Decoding
- Blood Relations
- Directions
- Logical Reasoning
- Visual Reasoning
- Data Sufficiency

### Coding Round
- Array manipulation
- String operations
- Mathematical problems
- Pattern printing
- Searching & Sorting

**Languages Allowed:**
C, C++, Java, Python, Perl

## Preparation Strategy

### 1. Understand the Pattern
Take a diagnostic test to understand your strengths and weaknesses.

### 2. Create a Study Plan
- Dedicate 2-3 months for preparation
- Allocate specific time for each section
- Focus more on weak areas

### 3. Topic-wise Preparation

**Quantitative Aptitude:**
- Start with basics
- Learn formulas and shortcuts
- Practice 20-25 questions daily
- Focus on speed and accuracy

**Verbal Ability:**
- Read newspapers and articles daily
- Learn new words and their usage
- Practice grammar rules
- Attempt reading comprehension passages

**Reasoning:**
- Understand different question types
- Practice puzzles regularly
- Develop logical thinking
- Time yourself while solving

**Coding:**
- Master basic programming concepts
- Practice on HackerRank, CodeChef, LeetCode
- Focus on optimal solutions
- Learn common algorithms

### 4. Practice Mock Tests
- Attempt full-length mocks weekly
- Analyze performance after each test
- Work on time management
- Build test-taking stamina

## Recommended Resources

### Online Platforms
1. **PrepInsta** - Specifically for TCS NQT prep
2. **IndiaBix** - For aptitude practice
3. **HackerRank** - For coding practice
4. **GeeksforGeeks** - For coding and CS concepts

### Books
1. **Quantitative Aptitude** - R.S. Aggarwal
2. **Verbal Ability** - Arun Sharma
3. **Logical Reasoning** - A Modern Approach by R.S. Aggarwal

### YouTube Channels
- TCS NQT Preparation channels
- Aptitude prep channels
- Coding tutorial channels

## Important Tips

### During Preparation
- Consistency is key
- Don't skip topics
- Review mistakes regularly
- Maintain a formula sheet
- Practice previous year papers

### During Exam
- Read questions carefully
- Attempt known questions first
- Don't spend too much time on one question
- Manage time wisely
- Double-check coding solutions
- Use elimination technique for MCQs

## Coding Tips

1. **Understand the Problem:** Read carefully
2. **Plan Your Approach:** Think before coding
3. **Write Clean Code:** Use proper variable names
4. **Test Your Code:** Check with sample inputs
5. **Handle Edge Cases:** Consider all scenarios
6. **Optimize:** Look for better time/space complexity

## Common Mistakes to Avoid

- Starting preparation too late
- Ignoring verbal/reasoning sections
- Not practicing coding regularly
- Skipping mock tests
- Poor time management
- Not reading questions properly
- Panic during the exam

## Post-NQT Process

After clearing NQT:
1. **Interview Call:** Based on NQT score
2. **Technical Interview:** Programming, CS fundamentals
3. **Managerial Round:** Behavioral questions
4. **HR Round:** Final discussion
5. **Document Verification**
6. **Offer Letter**

## Conclusion

Cracking TCS NQT requires dedicated preparation, consistent practice, and smart strategy. Start early, practice regularly, and stay focused. With the right approach, you can definitely clear TCS NQT and kickstart your IT career!

All the best!`,
        category: "Aptitude Tests",
        readTime: "12 min read",
        author: "Jobs Adda Team",
      },
      {
        title: "Resume Writing Tips for Freshers in 2025",
        slug: "resume-writing-tips-freshers",
        excerpt: "Learn how to create an ATS-friendly resume that stands out to recruiters. Includes templates, dos and don'ts, and real examples.",
        content: `# Resume Writing Tips for Freshers in 2025

## Why Your Resume Matters

Your resume is often the first impression you make on potential employers. A well-crafted resume can significantly increase your chances of getting interview calls, while a poorly written one might get rejected within seconds.

## ATS (Applicant Tracking System)

Before your resume reaches a human recruiter, it usually passes through an ATS. Here's what you need to know:

### What is ATS?
ATS software scans resumes for relevant keywords, qualifications, and formatting before showing them to recruiters.

### How to Make Your Resume ATS-Friendly
1. Use standard section headings
2. Avoid tables, graphics, and special characters
3. Use common fonts (Arial, Calibri, Times New Roman)
4. Include relevant keywords from job description
5. Save as .docx or PDF (check job posting for preferred format)
6. Use bullet points instead of paragraphs

## Resume Structure for Freshers

### 1. Contact Information
- Full Name (larger font)
- Phone Number
- Email Address (professional)
- LinkedIn Profile (optional but recommended)
- GitHub Profile (for tech roles)
- Location (City, State)

**Example:**
\`\`\`
John Doe
+91-9876543210 | john.doe@email.com
linkedin.com/in/johndoe | github.com/johndoe
Bangalore, Karnataka
\`\`\`

### 2. Career Objective / Summary
A 2-3 line statement about your career goals and what you bring to the table.

**Good Example:**
"Recent Computer Science graduate seeking a Software Engineer position to apply my programming skills and problem-solving abilities. Proficient in Java, Python, and web development with hands-on experience in building full-stack applications."

**Avoid:**
Generic statements like "Seeking a challenging position in a reputed organization"

### 3. Education
List in reverse chronological order (latest first).

**Format:**
- Degree, Major
- University/College Name
- Year of Passing
- Percentage/CGPA

**Example:**
\`\`\`
B.Tech in Computer Science Engineering
ABC Institute of Technology
2021 - 2025 | CGPA: 8.5/10

12th Standard (CBSE)
XYZ Senior Secondary School
2021 | Percentage: 85%
\`\`\`

### 4. Technical Skills
Categorize your skills for better readability.

**Example:**
\`\`\`
Programming Languages: Java, Python, C++, JavaScript
Web Technologies: HTML, CSS, React.js, Node.js
Database: MySQL, MongoDB
Tools & Technologies: Git, VS Code, Postman
Frameworks: Express.js, Spring Boot
\`\`\`

### 5. Projects
Most important section for freshers! Include 2-4 significant projects.

**For Each Project Include:**
- Project Name and Duration
- Technologies Used
- Brief Description
- Your Role/Contribution
- Key Features
- Link (if hosted)

**Example:**
\`\`\`
E-Commerce Website | Jun 2024 - Aug 2024
Technologies: React.js, Node.js, MongoDB, Express.js

- Developed a full-stack e-commerce platform with user authentication and payment integration
- Implemented RESTful APIs for product management and order processing
- Integrated Razorpay payment gateway for secure transactions
- Added search and filter functionality for better user experience
- Deployed on Heroku with MongoDB Atlas for database
Link: github.com/johndoe/ecommerce-project
\`\`\`

### 6. Internships (if any)
Similar format to projects. Include:
- Company Name
- Duration
- Role/Position
- Key Responsibilities
- Technologies Used
- Achievements

### 7. Certifications
List relevant certifications with issuing organization.

**Example:**
- Full Stack Web Development - Coursera (2024)
- Python for Data Science - Udemy (2024)
- AWS Cloud Practitioner - Amazon Web Services (2024)

### 8. Achievements & Awards
Include academic achievements, competitions, hackathons.

**Examples:**
- Winner, College Hackathon 2024
- Rank 1 in Department (CSE)
- Published research paper in IEEE conference

### 9. Soft Skills
Keep it brief - 5-6 relevant skills.

**Example:**
Problem Solving, Team Collaboration, Time Management, Communication, Adaptability

## Resume Writing Tips

### DO's
✅ Keep it to 1 page
✅ Use action verbs (Developed, Implemented, Designed, Created)
✅ Quantify achievements when possible (Improved performance by 30%)
✅ Customize for each job application
✅ Use consistent formatting
✅ Proofread multiple times
✅ Get feedback from seniors/mentors
✅ Update regularly

### DON'Ts
❌ Include photograph (unless specifically asked)
❌ Mention irrelevant personal details (age, marital status)
❌ Use fancy fonts or colors
❌ Include false information
❌ Use first person (I, me, my)
❌ Have spelling or grammatical errors
❌ Make it too long or too short
❌ Include references (provide separately if asked)

## Common Mistakes to Avoid

1. **Generic Objective:** Customize it for each application
2. **Listing Responsibilities Instead of Achievements:** Focus on impact
3. **Poor Formatting:** Maintain consistency
4. **Typos and Errors:** Always proofread
5. **Including Irrelevant Information:** Keep it professional
6. **Lying or Exaggerating:** Be honest
7. **Using Email Like cutekitty@email.com:** Use professional email
8. **Not Updating:** Keep resume current

## Resume Checklist

Before sending your resume, check:

- [ ] Contact information is correct and professional
- [ ] No spelling or grammatical errors
- [ ] Consistent formatting throughout
- [ ] Relevant keywords from job description included
- [ ] ATS-friendly format
- [ ] One page length
- [ ] PDF format (unless .docx is requested)
- [ ] File named professionally (JohnDoe_Resume.pdf)
- [ ] All links are working
- [ ] No irrelevant information

## Conclusion

A strong resume is your ticket to interview calls. Invest time in creating a well-structured, error-free, ATS-friendly resume that highlights your skills, projects, and achievements. Remember to customize it for each application and keep it updated.

Good luck with your job applications!`,
        category: "Resume Tips",
        readTime: "8 min read",
        author: "Jobs Adda Team",
      },
    ];

    sampleBlogs.forEach((blogData) => {
      const id = randomUUID();
      const blogPost: BlogPost = {
        ...blogData,
        id,
        author: blogData.author ?? "Jobs Adda Team",
        postedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
      };
      this.blogPosts.set(id, blogPost);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Job methods
  async getAllJobs(): Promise<Job[]> {
    return Array.from(this.jobs.values()).sort(
      (a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime()
    );
  }

  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const id = randomUUID();
    const job: Job = {
      ...insertJob,
      id,
      salary: insertJob.salary ?? null,
      companyLogo: insertJob.companyLogo ?? null,
      externalLinks: insertJob.externalLinks ?? null,
      postedDate: new Date(),
    };
    this.jobs.set(id, job);
    return job;
  }

  async updateJob(id: string, insertJob: InsertJob): Promise<Job | undefined> {
    const existingJob = this.jobs.get(id);
    if (!existingJob) {
      return undefined;
    }

    const updatedJob: Job = {
      ...insertJob,
      id,
      salary: insertJob.salary ?? null,
      companyLogo: insertJob.companyLogo ?? null,
      externalLinks: insertJob.externalLinks ?? null,
      postedDate: existingJob.postedDate,
    };
    this.jobs.set(id, updatedJob);
    return updatedJob;
  }

  async updateJobVisibility(id: string, isPublic: string): Promise<Job | undefined> {
    const existingJob = this.jobs.get(id);
    if (!existingJob) {
      return undefined;
    }
    const updatedJob = { ...existingJob, isPublic };
    this.jobs.set(id, updatedJob);
    return updatedJob;
  }

  async deleteJob(id: string): Promise<boolean> {
    return this.jobs.delete(id);
  }

  // Blog post methods
  async getAllBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort(
      (a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime()
    );
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(
      (post) => post.slug === slug
    );
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const existingPost = Array.from(this.blogPosts.values()).find(
      (post) => post.slug === insertBlogPost.slug
    );
    
    if (existingPost) {
      throw new Error("DUPLICATE_SLUG");
    }
    
    const id = randomUUID();
    const blogPost: BlogPost = {
      ...insertBlogPost,
      id,
      author: insertBlogPost.author ?? "Jobs Adda Team",
      postedDate: new Date(),
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  async updateBlogPost(id: string, insertBlogPost: InsertBlogPost): Promise<BlogPost | undefined> {
    const existingBlog = this.blogPosts.get(id);
    if (!existingBlog) {
      return undefined;
    }

    const updatedBlog: BlogPost = {
      ...insertBlogPost,
      id,
      author: insertBlogPost.author ?? "Jobs Adda Team",
      postedDate: existingBlog.postedDate,
    };
    this.blogPosts.set(id, updatedBlog);
    return updatedBlog;
  }

  async updateBlogVisibility(id: string, isPublic: string): Promise<BlogPost | undefined> {
    const existingBlog = this.blogPosts.get(id);
    if (!existingBlog) {
      return undefined;
    }
    const updatedBlog = { ...existingBlog, isPublic };
    this.blogPosts.set(id, updatedBlog);
    return updatedBlog;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    return this.blogPosts.delete(id);
  }

  // Contact submission methods
  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values()).sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  }

  async getContactSubmission(id: string): Promise<ContactSubmission | undefined> {
    return this.contactSubmissions.get(id);
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      ...insertSubmission,
      id,
      phone: insertSubmission.phone ?? null,
      submittedAt: new Date(),
      status: "unread",
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async updateContactSubmissionStatus(id: string, status: string): Promise<ContactSubmission | undefined> {
    const submission = this.contactSubmissions.get(id);
    if (!submission) return undefined;
    
    const updated: ContactSubmission = { ...submission, status };
    this.contactSubmissions.set(id, updated);
    return updated;
  }

  async deleteContactSubmission(id: string): Promise<boolean> {
    return this.contactSubmissions.delete(id);
  }

  // Social link methods
  async getAllSocialLinks(): Promise<SocialLink[]> {
    return Array.from(this.socialLinks.values()).sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async getSocialLink(id: string): Promise<SocialLink | undefined> {
    return this.socialLinks.get(id);
  }

  async createOrUpdateSocialLink(insertLink: InsertSocialLink): Promise<SocialLink> {
    const existing = Array.from(this.socialLinks.values()).find(
      (link) => link.platform === insertLink.platform
    );
    
    if (existing) {
      const updated: SocialLink = {
        ...existing,
        ...insertLink,
        updatedAt: new Date(),
      };
      this.socialLinks.set(existing.id, updated);
      return updated;
    }
    
    const id = randomUUID();
    const link: SocialLink = {
      ...insertLink,
      id,
      displayName: insertLink.displayName ?? null,
      updatedAt: new Date(),
    };
    this.socialLinks.set(id, link);
    return link;
  }

  async deleteSocialLink(id: string): Promise<boolean> {
    return this.socialLinks.delete(id);
  }
}

// Database-backed storage using Drizzle ORM
export class DbStorage implements IStorage {
  private db: ReturnType<typeof drizzle>;
  private initialized = false;

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is required for DbStorage");
    }
    const sql = neon(process.env.DATABASE_URL);
    this.db = drizzle(sql);
  }

  async initialize() {
    if (this.initialized) return;
    
    // Check if admin user exists, if not create it
    const adminEmail = "mahatheersyed786@gmail.com";
    const existingAdmin = await this.getUserByUsername(adminEmail);
    
    if (!existingAdmin) {
      await this.db.insert(users).values({
        username: adminEmail,
        password: "786@Alha",
      });
    }
    
    this.initialized = true;
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Job methods
  async getAllJobs(): Promise<Job[]> {
    try {
      const result = await this.db.select().from(jobs).orderBy(desc(jobs.postedDate));
      return result || [];
    } catch (error) {
      console.error('Error fetching jobs:', error);
      return [];
    }
  }

  async getJob(id: string): Promise<Job | undefined> {
    const result = await this.db.select().from(jobs).where(eq(jobs.id, id));
    return result[0];
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const result = await this.db.insert(jobs).values({
      ...insertJob,
      salary: insertJob.salary ?? null,
      companyLogo: insertJob.companyLogo ?? null,
      externalLinks: insertJob.externalLinks ?? null,
    }).returning();
    return result[0];
  }

  async updateJob(id: string, insertJob: InsertJob): Promise<Job | undefined> {
    await this.db.update(jobs)
      .set({
        ...insertJob,
        salary: insertJob.salary ?? null,
        companyLogo: insertJob.companyLogo ?? null,
        externalLinks: insertJob.externalLinks ?? null,
      })
      .where(eq(jobs.id, id));
    
    // Fetch and return the updated job
    const result = await this.db.select().from(jobs).where(eq(jobs.id, id));
    return result[0];
  }

  async updateJobVisibility(id: string, isPublic: string): Promise<Job | undefined> {
    await this.db.update(jobs)
      .set({ isPublic })
      .where(eq(jobs.id, id));
    
    const result = await this.db.select().from(jobs).where(eq(jobs.id, id));
    return result[0];
  }

  async deleteJob(id: string): Promise<boolean> {
    try {
      const result = await this.db.delete(jobs).where(eq(jobs.id, id));
      return true;
    } catch (error) {
      console.error('Error deleting job:', error);
      return false;
    }
  }

  // Blog post methods
  async getAllBlogPosts(): Promise<BlogPost[]> {
    try {
      const result = await this.db.select().from(blogPosts).orderBy(desc(blogPosts.postedDate));
      return result || [];
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      return [];
    }
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    const result = await this.db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return result[0];
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const result = await this.db.insert(blogPosts).values({
      ...insertBlogPost,
      author: insertBlogPost.author ?? "Jobs Adda Team",
    }).returning();
    return result[0];
  }

  async updateBlogPost(id: string, insertBlogPost: InsertBlogPost): Promise<BlogPost | undefined> {
    await this.db.update(blogPosts)
      .set({
        ...insertBlogPost,
        author: insertBlogPost.author ?? "Jobs Adda Team",
      })
      .where(eq(blogPosts.id, id));
    
    // Fetch and return the updated blog
    const result = await this.db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return result[0];
  }

  async updateBlogVisibility(id: string, isPublic: string): Promise<BlogPost | undefined> {
    await this.db.update(blogPosts)
      .set({ isPublic })
      .where(eq(blogPosts.id, id));
    
    const result = await this.db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return result[0];
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    try {
      const result = await this.db.delete(blogPosts).where(eq(blogPosts.id, id));
      return true;
    } catch (error) {
      console.error('Error deleting blog post:', error);
      return false;
    }
  }

  // Contact submission methods
  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    try {
      const result = await this.db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.submittedAt));
      return result || [];
    } catch (error) {
      console.error('Error fetching contact submissions:', error);
      return [];
    }
  }

  async getContactSubmission(id: string): Promise<ContactSubmission | undefined> {
    const result = await this.db.select().from(contactSubmissions).where(eq(contactSubmissions.id, id));
    return result[0];
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const result = await this.db.insert(contactSubmissions).values({
      ...insertSubmission,
      phone: insertSubmission.phone ?? null,
    }).returning();
    return result[0];
  }

  async updateContactSubmissionStatus(id: string, status: string): Promise<ContactSubmission | undefined> {
    await this.db.update(contactSubmissions)
      .set({ status })
      .where(eq(contactSubmissions.id, id));
    
    // Fetch and return the updated submission
    const result = await this.db.select().from(contactSubmissions).where(eq(contactSubmissions.id, id));
    return result[0];
  }

  async deleteContactSubmission(id: string): Promise<boolean> {
    try {
      await this.db.delete(contactSubmissions).where(eq(contactSubmissions.id, id));
      return true;
    } catch (error) {
      console.error('Error deleting contact submission:', error);
      return false;
    }
  }

  // Social link methods
  async getAllSocialLinks(): Promise<SocialLink[]> {
    try {
      const result = await this.db.select().from(socialLinks).orderBy(desc(socialLinks.updatedAt));
      return Array.isArray(result) ? result : [];
    } catch (error) {
      console.error('Error fetching social links:', error);
      return [];
    }
  }

  async getSocialLink(id: string): Promise<SocialLink | undefined> {
    try {
      const result = await this.db.select().from(socialLinks).where(eq(socialLinks.id, id));
      return Array.isArray(result) ? result[0] : undefined;
    } catch (error) {
      console.error('Error fetching social link:', error);
      return undefined;
    }
  }

  async createOrUpdateSocialLink(insertLink: InsertSocialLink): Promise<SocialLink> {
    try {
      // Use upsert with raw SQL to work around Neon HTTP driver issues with where clauses
      const result = await this.db.execute(sql`
        INSERT INTO social_links (platform, url, display_name, is_active, updated_at)
        VALUES (${insertLink.platform}, ${insertLink.url}, ${insertLink.displayName || null}, ${insertLink.isActive}, NOW())
        ON CONFLICT (platform) DO UPDATE SET
          url = ${insertLink.url},
          display_name = ${insertLink.displayName || null},
          is_active = ${insertLink.isActive},
          updated_at = NOW()
        RETURNING *
      `);
      
      const rows = Array.isArray(result) ? result : [];
      if (rows.length > 0) return rows[0];
      throw new Error('Failed to save social link');
    } catch (error) {
      console.error('Error creating/updating social link:', error);
      throw error;
    }
  }

  async deleteSocialLink(id: string): Promise<boolean> {
    try {
      await this.db.delete(socialLinks).where(eq(socialLinks.id, id));
      return true;
    } catch (error) {
      console.error('Error deleting social link:', error);
      return false;
    }
  }
}

// Use DbStorage for production, MemStorage for development without database
const storageInstance = process.env.DATABASE_URL ? new DbStorage() : new MemStorage();
console.log(`[Storage] Using ${storageInstance instanceof DbStorage ? 'DbStorage (PostgreSQL)' : 'MemStorage (in-memory)'}`);
export const storage = storageInstance;
