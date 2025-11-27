import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, Clock, Building2 } from "lucide-react";
import { format } from "date-fns";
import type { Job } from "@shared/schema";

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const isNew = new Date().getTime() - new Date(job.postedDate).getTime() < 24 * 60 * 60 * 1000;

  return (
    <Card className="hover-elevate active-elevate-2 transition-all duration-200 h-full flex flex-col overflow-hidden" data-testid={`card-job-${job.id}`}>
      {job.jobImage && (
        <div className="w-full h-40 overflow-hidden bg-muted">
          <img src={job.jobImage} alt={job.jobTitle} className="w-full h-full object-cover hover:scale-105 transition-transform" />
        </div>
      )}
      <CardHeader className="space-y-4 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt={`${job.companyName} logo`}
                className="h-12 w-12 rounded-md object-cover border"
              />
            ) : (
              <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center border">
                <Building2 className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg leading-tight line-clamp-1" data-testid={`text-job-title-${job.id}`}>
                {job.jobTitle}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-1" data-testid={`text-company-${job.id}`}>
                {job.companyName}
              </p>
            </div>
          </div>
          {isNew && (
            <Badge variant="default" className="shrink-0">
              New
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3 flex-1 pb-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-1">
            <MapPin className="h-3 w-3" />
            {job.location}
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <Briefcase className="h-3 w-3" />
            {job.jobType}
          </Badge>
          <Badge variant="secondary">
            {job.experienceLevel}
          </Badge>
        </div>

        {job.salary && (
          <p className="text-sm font-medium text-foreground" data-testid={`text-salary-${job.id}`}>
            {job.salary}
          </p>
        )}

        <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-description-${job.id}`}>
          {job.description}
        </p>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 pt-4 border-t">
        <div className="flex items-center justify-between w-full text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span data-testid={`text-posted-date-${job.id}`}>
              Posted {format(new Date(job.postedDate), "MMM d, yyyy")}
            </span>
          </div>
        </div>

        <div className="flex gap-2 w-full">
          <Link href={`/jobs/${job.id}`} className="flex-1">
            <Button variant="outline" className="w-full" data-testid={`button-view-details-${job.id}`}>
              View Details
            </Button>
          </Link>
          <Button
            className="flex-1"
            onClick={() => window.open(job.applyUrl, '_blank')}
            data-testid={`button-apply-${job.id}`}
          >
            Apply Now
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
