import { useRoute, Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Briefcase,
  Clock,
  Building2,
  ExternalLink,
  ChevronLeft,
  AlertCircle,
  MessageCircle,
  Video,
  Send,
  Link as LinkIcon,
  Instagram,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Job, BlogPost } from "@shared/schema";
import { JobCard } from "@/components/JobCard";

type ExternalLink = { type: string; url: string };

export default function JobDetailPage() {
  const [, navigate] = useLocation();
  const [, params] = useRoute("/jobs/:id");
  const jobId = params?.id;

  const { data: job, isLoading, error } = useQuery<Job>({
    queryKey: ["/api/jobs", jobId],
    enabled: !!jobId,
  });

  const { data: allJobs } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const { data: blogs } = useQuery<BlogPost[]>({
    queryKey: ["/api/blogs"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Skeleton className="h-10 w-32 mb-6" />
          <Card>
            <CardHeader className="space-y-4">
              <div className="flex items-start gap-4">
                <Skeleton className="h-20 w-20 rounded-md" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-6 w-1/2" />
                </div>
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link href="/">
            <Button variant="ghost" className="gap-2 mb-6" data-testid="button-back">
              <ChevronLeft className="h-4 w-4" />
              Back to Jobs
            </Button>
          </Link>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Job not found or failed to load. Please try again later.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  const isNew = new Date().getTime() - new Date(job.postedDate).getTime() < 24 * 60 * 60 * 1000;

  let externalLinks: ExternalLink[] = [];
  if (job.externalLinks) {
    try {
      const parsed = JSON.parse(job.externalLinks);
      externalLinks = Array.isArray(parsed) ? parsed : [];
    } catch {
      externalLinks = [];
    }
  }

  const getLinkIcon = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes('whatsapp')) return MessageCircle;
    if (lowerType.includes('telegram')) return Send;
    if (lowerType.includes('youtube')) return Video;
    if (lowerType.includes('instagram')) return Instagram;
    return LinkIcon;
  };

  const getLinkColor = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes('whatsapp')) return 'bg-green-100 text-green-600 hover:bg-green-200';
    if (lowerType.includes('telegram')) return 'bg-blue-100 text-blue-600 hover:bg-blue-200';
    if (lowerType.includes('youtube')) return 'bg-red-100 text-red-600 hover:bg-red-200';
    if (lowerType.includes('instagram')) return 'bg-pink-100 text-pink-600 hover:bg-pink-200';
    return 'bg-primary/10 text-primary hover:bg-primary/20';
  };

  const customRecommendedJobIds = job?.recommendedJobIds ? 
    JSON.parse(job.recommendedJobIds).filter((id: string) => typeof id === 'string') : [];
  const customRecommendedBlogIds = job?.recommendedBlogIds ? 
    JSON.parse(job.recommendedBlogIds).filter((id: string) => typeof id === 'string') : [];

  const recommendedJobs = customRecommendedJobIds.length > 0
    ? allJobs?.filter(j => customRecommendedJobIds.includes(j.id) && j.isPublic === "true") || []
    : allJobs?.filter(j => j.id !== jobId && j.isPublic === "true").slice(0, 3) || [];

  const recommendedBlogs = customRecommendedBlogIds.length > 0
    ? blogs?.filter(b => customRecommendedBlogIds.includes(b.id) && b.isPublic === "true") || []
    : blogs?.filter(b => b.isPublic === "true").slice(0, 2) || [];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="gap-2 mb-6" data-testid="button-back">
            <ChevronLeft className="h-4 w-4" />
            Back to Jobs
          </Button>
        </Link>

        <Card>
          <CardHeader className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                {job.companyLogo ? (
                  <img
                    src={job.companyLogo}
                    alt={`${job.companyName} logo`}
                    className="h-20 w-20 rounded-md object-cover border"
                  />
                ) : (
                  <div className="h-20 w-20 rounded-md bg-muted flex items-center justify-center border">
                    <Building2 className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-start gap-2">
                    <h1 className="text-3xl font-bold leading-tight" data-testid="text-job-title">
                      {job.jobTitle}
                    </h1>
                    {isNew && <Badge variant="default">New</Badge>}
                  </div>
                  <p className="text-xl text-muted-foreground" data-testid="text-company-name">
                    {job.companyName}
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                className="gap-2 shrink-0"
                onClick={() => window.open(job.applyUrl, '_blank')}
                data-testid="button-apply-now"
              >
                Apply Now
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex flex-wrap gap-3">
              <Badge variant="secondary" className="gap-2 px-3 py-1.5">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{job.location}</span>
              </Badge>
              <Badge variant="secondary" className="gap-2 px-3 py-1.5">
                <Briefcase className="h-4 w-4" />
                <span className="text-sm">{job.jobType}</span>
              </Badge>
              <Badge variant="secondary" className="px-3 py-1.5">
                <span className="text-sm">{job.experienceLevel}</span>
              </Badge>
              {job.salary && (
                <Badge variant="secondary" className="px-3 py-1.5">
                  <span className="text-sm font-semibold">{job.salary}</span>
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span data-testid="text-posted-date">
                Posted {formatDistanceToNow(new Date(job.postedDate), { addSuffix: true })}
              </span>
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="space-y-8 pt-6">
            {job.jobImage && (
              <section>
                <div className="w-full rounded-lg overflow-hidden border shadow-sm">
                  <img src={job.jobImage} alt={job.jobTitle} className="w-full h-auto max-h-96 object-cover" />
                </div>
              </section>
            )}

            <section>
              <h2 className="text-xl font-semibold mb-4" data-testid="text-description-heading">Job Description</h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed" data-testid="text-description-content">
                  {job.description}
                </p>
              </div>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold mb-4" data-testid="text-requirements-heading">Requirements</h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed" data-testid="text-requirements-content">
                  {job.requirements}
                </p>
              </div>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold mb-4" data-testid="text-how-to-apply-heading">How to Apply</h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed" data-testid="text-how-to-apply-content">
                  {job.howToApply}
                </p>
              </div>
            </section>

            <Separator />

            {externalLinks.length > 0 && (
              <>
                <section>
                  <h2 className="text-xl font-semibold mb-4">Related Links</h2>
                  <div className="grid gap-3">
                    {externalLinks.map((link, index) => {
                      const Icon = getLinkIcon(link.type);
                      const linkColor = getLinkColor(link.type);
                      return (
                        <a
                          key={index}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-4 border rounded-lg hover:shadow-md transition-all group"
                        >
                          <div className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 transition-all ${linkColor}`}>
                            <Icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold group-hover:text-primary transition-colors capitalize">
                              {link.type}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">
                              {link.url}
                            </p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </section>

                <Separator />
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="gap-2 flex-1"
                onClick={() => window.open(job.applyUrl, '_blank')}
                data-testid="button-apply-bottom"
              >
                Apply Now
                <ExternalLink className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full flex-1"
                onClick={() => navigate("/")}
                data-testid="button-browse-jobs"
              >
                Browse More Jobs
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recommended Jobs Section */}
        {recommendedJobs.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Similar Job Openings</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendedJobs.map((recommendedJob) => (
                <Link key={recommendedJob.id} href={`/jobs/${recommendedJob.id}`}>
                  <JobCard job={recommendedJob} />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Blogs Section */}
        {recommendedBlogs && recommendedBlogs.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Related Blog Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedBlogs.map((blog) => (
                <Link key={blog.id} href={`/blog/${blog.slug}`} className="group">
                  <Card className="h-full hover:shadow-lg transition-shadow overflow-hidden">
                    <CardHeader className="space-y-3 pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                            {blog.title}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-1">{blog.category}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 pb-3">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{blog.readTime}</span>
                        <span>{formatDistanceToNow(new Date(blog.postedDate), { addSuffix: true })}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
