import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChevronLeft, Target, Users, Briefcase, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const [, navigate] = useLocation();
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="gap-2 mb-6">
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">About Jobs Adda Freshers</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your trusted platform for discovering off-campus hiring opportunities from top companies
            </p>
          </div>

          <Card>
            <CardHeader>
              <h2 className="text-2xl font-semibold">Our Mission</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Jobs Adda Freshers is dedicated to bridging the gap between talented fresh graduates and 
                leading companies offering off-campus hiring opportunities. We understand the challenges 
                faced by freshers in finding the right opportunities, and we're here to make that journey easier.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our platform aggregates the latest job openings from top companies, making it simple for 
                job seekers to discover, explore, and apply to positions that match their skills and aspirations.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Our Goal</h3>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To become the go-to platform for fresh graduates seeking off-campus opportunities, 
                  providing them with comprehensive job listings, application resources, and career guidance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Who We Serve</h3>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Fresh graduates and early-career professionals looking for opportunities in top companies 
                  through off-campus hiring drives. We focus on roles suitable for freshers and those with 
                  0-3 years of experience.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">What We Offer</h3>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Curated job listings from top companies</li>
                  <li>• Detailed job descriptions and requirements</li>
                  <li>• Direct application links</li>
                  <li>• Community resources and support groups</li>
                  <li>• Regular updates on new opportunities</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Why Choose Us</h3>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Verified job postings from reputable companies</li>
                  <li>• User-friendly search and filter options</li>
                  <li>• Mobile-responsive design for on-the-go access</li>
                  <li>• Regular updates with latest openings</li>
                  <li>• Community support through group links</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-primary/5">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-semibold">Start Your Journey Today</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Join thousands of fresh graduates who have found their dream jobs through Jobs Adda Freshers. 
                  Browse our latest listings and take the first step towards your career success.
                </p>
                <Button size="lg" className="gap-2" onClick={() => navigate("/")}>
                  <Briefcase className="h-5 w-5" />
                  Browse Jobs
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
