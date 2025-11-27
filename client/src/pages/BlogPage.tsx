import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { BlogPost } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

async function fetchBlogPosts(): Promise<BlogPost[]> {
  const response = await fetch("/api/blogs", {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch blog posts");
  }
  return response.json();
}

export default function BlogPage() {
  const { data: blogArticles, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogPosts,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg text-muted-foreground">Loading articles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg text-destructive">Failed to load blog articles. Please try again later.</p>
        </div>
      </div>
    );
  }

  // Filter to only show public blogs
  const publicBlogs = blogArticles?.filter(blog => blog.isPublic === "true") || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold">Career Resources & Guides</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert advice, preparation guides, and career tips to help you succeed in your job search and placement journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publicBlogs && publicBlogs.length > 0 ? (
            publicBlogs.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <CardTitle className="text-xl line-clamp-2">{article.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Calendar className="h-4 w-4" />
                    <span>Posted {formatDistanceToNow(new Date(article.postedDate), { addSuffix: true })}</span>
                  </div>
                  <Button variant="outline" className="w-full group" asChild>
                    <Link href={`/blog/${article.slug}`}>
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-lg text-muted-foreground">No blog articles available yet.</p>
            </div>
          )}
        </div>

        <div className="mt-12 p-6 bg-primary/5 rounded-lg border border-primary/20">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            More Resources Coming Soon
          </h2>
          <p className="text-muted-foreground mb-4">
            We're constantly creating new content to help you in your career journey. Check back regularly for fresh articles, guides, and preparation resources.
          </p>
          <p className="text-sm text-muted-foreground">
            Have a topic you'd like us to cover? <Link href="/contact" className="text-primary hover:underline">Contact us</Link> with your suggestions!
          </p>
        </div>
      </div>
    </div>
  );
}
