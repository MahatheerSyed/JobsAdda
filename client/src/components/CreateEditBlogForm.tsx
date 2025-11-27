import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertBlogPostSchema, type InsertBlogPost } from "@shared/schema";
import { Loader2 } from "lucide-react";

import { Switch } from "@/components/ui/switch";
import { useState } from "react";

interface CreateEditBlogFormProps {
  onSuccess?: () => void;
}

export function CreateEditBlogForm({ onSuccess }: CreateEditBlogFormProps) {
  const { toast } = useToast();
  const [isPublic, setIsPublic] = useState(true);

  const form = useForm<InsertBlogPost>({
    resolver: zodResolver(insertBlogPostSchema),
    defaultValues: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "",
      readTime: "",
      author: "Jobs Adda Team",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertBlogPost) => {
      await apiRequest("POST", "/api/blogs", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      toast({
        title: "Blog post created",
        description: "The blog post has been published successfully.",
      });
      form.reset();
      onSuccess?.();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error?.message || "Failed to create blog post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBlogPost) => {
    const submitData = {
      ...data,
      isPublic: isPublic ? "true" : "false",
    };
    createMutation.mutate(submitData);
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title *</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Complete Guide to Technical Interviews"
                  {...field}
                  onChange={(e) => {
                    field.onChange(e);
                    if (!form.getValues("slug")) {
                      form.setValue("slug", generateSlug(e.target.value));
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL Slug *</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., technical-interview-guide"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                This will be used in the article URL. Auto-generated from title but can be customized.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category *</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Interview Prep, Career Guide, Resume Tips"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="excerpt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Excerpt *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Brief summary of the article (2-3 sentences)"
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                A short description that appears on the blog listing page
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content (Markdown) *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Write your article content using Markdown formatting..."
                  rows={15}
                  className="font-mono text-sm"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Use Markdown for formatting: # for headings, ** for bold, * for lists, etc.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="readTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Read Time *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., 10 min read"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Author *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Jobs Adda Team"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex items-center justify-between border-t pt-6">
          <div>
            <h3 className="text-lg font-medium">Visibility</h3>
            <p className="text-sm text-muted-foreground">Make this blog post visible to all users</p>
          </div>
          <Switch 
            checked={isPublic} 
            onCheckedChange={setIsPublic}
          />
        </div>

        <div className="flex justify-end gap-3 pt-6">
          <Button
            type="submit"
            disabled={createMutation.isPending}
          >
            {createMutation.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Publish Blog Post
          </Button>
        </div>
      </form>
    </Form>
  );
}
