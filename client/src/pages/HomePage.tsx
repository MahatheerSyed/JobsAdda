import { useState, useMemo, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { JobCard } from "@/components/JobCard";
import { SearchFilterPanel } from "@/components/SearchFilterPanel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Briefcase, CheckCircle, Users, Zap, Target } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SlidersHorizontal } from "lucide-react";
import type { Job } from "@shared/schema";

interface HomePageProps {
  searchQuery?: string;
}

export default function HomePage({ searchQuery = "" }: HomePageProps) {
  const jobsRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState({
    jobTypes: [] as string[],
    experienceLevels: [] as string[],
    locations: [] as string[],
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const scrollToJobs = () => {
    jobsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const { data: jobs, isLoading, error } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const handleClearFilters = () => {
    setFilters({
      jobTypes: [],
      experienceLevels: [],
      locations: [],
    });
  };

  const filteredJobs = useMemo(() => {
    if (!jobs) return undefined;
    
    return jobs.filter((job) => {
      // Only show public jobs
      if (job.isPublic !== "true") return false;

      const matchesSearch =
        !searchQuery ||
        job.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesJobType =
        filters.jobTypes.length === 0 ||
        filters.jobTypes.some(type => 
          job.jobType.toLowerCase().includes(type.toLowerCase())
        );

      const matchesExperience =
        filters.experienceLevels.length === 0 ||
        filters.experienceLevels.some(level =>
          job.experienceLevel.toLowerCase().includes(level.toLowerCase())
        );

      return matchesSearch && matchesJobType && matchesExperience;
    });
  }, [jobs, searchQuery, filters]);

  const JobGrid = ({ jobs }: { jobs: Job[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );

  const JobSkeleton = () => (
    <Card className="h-full">
      <div className="p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Skeleton className="h-12 w-12 rounded-md" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-20" />
        </div>
        <Skeleton className="h-10 w-full" />
        <div className="flex gap-2">
          <Skeleton className="h-9 flex-1" />
          <Skeleton className="h-9 flex-1" />
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-primary/10 via-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                Your Gateway to Top Careers
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Latest Fresher Jobs 2025
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover off-campus hiring opportunities from India's leading companies. Get your dream job and build a successful career.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2" onClick={scrollToJobs}>
                <Briefcase className="h-5 w-5" />
                Explore Jobs
              </Button>
              <Link href="/about">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Brand & Why Choose Us Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="/attached_assets/stock_images/professional_team_co_bf5e93ce.jpg" alt="Professional team collaboration" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                About Jobs Adda Freshers
              </h2>
              <p className="text-lg text-muted-foreground">
                We're India's most trusted platform connecting fresh graduates with exceptional career opportunities. Our mission is to bridge the gap between talented freshers and leading organizations seeking fresh talent.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Curated Opportunities</p>
                  <p className="text-sm text-muted-foreground">Hand-picked jobs from verified companies</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Expert Resources</p>
                  <p className="text-sm text-muted-foreground">Career tips, interview guides, and preparation resources</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Community Support</p>
                  <p className="text-sm text-muted-foreground">Connect with peers and join our WhatsApp, Telegram communities</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">28+</div>
              <p className="text-sm text-muted-foreground font-medium">Active Job Listings</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <p className="text-sm text-muted-foreground font-medium">Candidates Helped</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-sm text-muted-foreground font-medium">Partner Companies</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <p className="text-sm text-muted-foreground font-medium">Success Rate</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-muted/50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Jobs Adda Freshers?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide everything you need to land your first job successfully
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-8 text-center hover:shadow-lg transition-all overflow-hidden">
              <div className="h-32 mb-4 rounded-lg overflow-hidden">
                <img src="/attached_assets/stock_images/diverse_group_of_you_2c7b5661.jpg" alt="Active community" className="w-full h-full object-cover" />
              </div>
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Active Community</h3>
              <p className="text-muted-foreground">
                Join thousands of freshers, get peer support, share experiences, and grow together
              </p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-all overflow-hidden">
              <div className="h-32 mb-4 rounded-lg overflow-hidden">
                <img src="/attached_assets/stock_images/graduate_student_hap_ada6e481.jpg" alt="Quality placements" className="w-full h-full object-cover" />
              </div>
              <Target className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Quality Placements</h3>
              <p className="text-muted-foreground">
                Access verified jobs with competitive packages and genuine career growth opportunities
              </p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-all">
              <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Latest Opportunities</h3>
              <p className="text-muted-foreground">
                Stay updated with real-time job postings from top companies actively hiring freshers across India
              </p>
            </Card>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8" ref={jobsRef}>
        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24">
              <Card className="p-6">
                <SearchFilterPanel
                  filters={filters}
                  onFilterChange={setFilters}
                  onClearAll={handleClearFilters}
                />
              </Card>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold flex items-center gap-2" data-testid="text-latest-jobs-heading">
                  <Briefcase className="h-6 w-6" />
                  Latest Jobs
                </h2>
                {filteredJobs && (
                  <p className="text-sm text-muted-foreground mt-1" data-testid="text-job-count">
                    Showing {filteredJobs.length} of {jobs?.length || 0} jobs
                  </p>
                )}
              </div>

              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="outline" className="gap-2" data-testid="button-filters-mobile">
                    <SlidersHorizontal className="h-4 w-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <SearchFilterPanel
                      filters={filters}
                      onFilterChange={(newFilters) => {
                        setFilters(newFilters);
                        setMobileFiltersOpen(false);
                      }}
                      onClearAll={() => {
                        handleClearFilters();
                        setMobileFiltersOpen(false);
                      }}
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {error && (
              <Alert variant="destructive" data-testid="alert-error">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Failed to load jobs. Please try again later.
                </AlertDescription>
              </Alert>
            )}

            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 9 }).map((_, i) => (
                  <JobSkeleton key={i} />
                ))}
              </div>
            )}

            {!isLoading && !error && filteredJobs && filteredJobs.length === 0 && (
              <Card className="p-12 text-center" data-testid="card-no-jobs">
                <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2" data-testid="text-no-jobs-heading">No jobs found</h3>
                <p className="text-muted-foreground mb-4" data-testid="text-no-jobs-message">
                  Try adjusting your search or filters
                </p>
                <Button onClick={handleClearFilters} variant="outline" data-testid="button-clear-filters-empty">
                  Clear Filters
                </Button>
              </Card>
            )}

            {!isLoading && !error && filteredJobs && filteredJobs.length > 0 && (
              <div data-testid="grid-jobs">
                <JobGrid jobs={filteredJobs} />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
