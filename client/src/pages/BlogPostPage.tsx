import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { BlogPost } from "@shared/schema";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft, User } from "lucide-react";
import ReactMarkdown from "react-markdown";

async function fetchBlogPost(slug: string): Promise<BlogPost> {
  const response = await fetch(`/api/blogs/${slug}`, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch blog post");
  }
  return response.json();
}

export default function BlogPostPage() {
  const [match, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";

  const { data: blogPost, isLoading, error } = useQuery({
    queryKey: ["blog", slug],
    queryFn: () => fetchBlogPost(slug),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-muted-foreground">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !blogPost) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-destructive mb-4">Failed to load blog article.</p>
          <Button variant="outline" asChild>
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Articles
          </Link>
        </Button>

        <article className="prose prose-slate dark:prose-invert max-w-none">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <Badge variant="secondary" className="text-sm">
                {blogPost.category}
              </Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {blogPost.readTime}
              </span>
            </div>

            <h1 className="text-4xl font-bold mb-4 leading-tight">
              {blogPost.title}
            </h1>

            <p className="text-xl text-muted-foreground mb-6">
              {blogPost.excerpt}
            </p>

            <div className="flex items-center gap-6 text-sm text-muted-foreground border-t border-b py-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{blogPost.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{format(new Date(blogPost.postedDate), "MMMM d, yyyy")}</span>
              </div>
            </div>
          </div>

          <div className="blog-content">
            <ReactMarkdown>{blogPost.content}</ReactMarkdown>
          </div>
        </article>

        <div className="mt-12 pt-8 border-t">
          <div className="flex justify-between items-center">
            <Button variant="outline" asChild>
              <Link href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Articles
              </Link>
            </Button>
            <Button asChild>
              <Link href="/jobs">
                Browse Jobs
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
