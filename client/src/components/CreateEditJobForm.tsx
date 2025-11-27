import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertJobSchema, type Job, type InsertJob, type BlogPost } from "@shared/schema";
import { Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface CreateEditJobFormProps {
  job?: Job;
  onSuccess?: () => void;
}

type ExternalLink = { type: string; url: string };

const parseExternalLinks = (linksJson: string | null | undefined): ExternalLink[] => {
  if (!linksJson) return [];
  try {
    const parsed = JSON.parse(linksJson);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const parseRecommendedIds = (idsJson: string | null | undefined): string[] => {
  if (!idsJson) return [];
  try {
    const parsed = JSON.parse(idsJson);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function CreateEditJobForm({ job, onSuccess }: CreateEditJobFormProps) {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const isEditing = !!job;
  const [links, setLinks] = useState<ExternalLink[]>(() => 
    parseExternalLinks(job?.externalLinks)
  );
  const [recommendedJobIds, setRecommendedJobIds] = useState<string[]>(() =>
    parseRecommendedIds(job?.recommendedJobIds)
  );
  const [recommendedBlogIds, setRecommendedBlogIds] = useState<string[]>(() =>
    parseRecommendedIds(job?.recommendedBlogIds)
  );
  const [isPublic, setIsPublic] = useState<boolean>(() => 
    job?.isPublic !== "false"
  );
  const [jobImagePreview, setJobImagePreview] = useState<string | null>(job?.jobImage || null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const { data: allJobs } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const { data: blogs } = useQuery<BlogPost[]>({
    queryKey: ["/api/blogs"],
  });

  const handleAuthError = (error: any) => {
    if (error?.message?.includes("401") || error?.status === 401) {
      toast({
        title: "Session expired",
        description: "Please login again to continue.",
        variant: "destructive",
      });
      navigate("/login");
    }
  };

  const form = useForm<InsertJob>({
    resolver: zodResolver(insertJobSchema),
    defaultValues: job
      ? {
          companyName: job.companyName,
          jobTitle: job.jobTitle,
          location: job.location,
          jobType: job.jobType,
          experienceLevel: job.experienceLevel,
          salary: job.salary || "",
          description: job.description,
          requirements: job.requirements,
          howToApply: job.howToApply,
          applyUrl: job.applyUrl,
          companyLogo: job.companyLogo || "",
          externalLinks: job.externalLinks || "",
        }
      : {
          companyName: "",
          jobTitle: "",
          location: "",
          jobType: "onsite",
          experienceLevel: "fresher",
          salary: "",
          description: "",
          requirements: "",
          howToApply: "",
          applyUrl: "",
          companyLogo: "",
          externalLinks: "",
        },
  });

  // Update form and links when job changes (edit mode) or when switching to create mode
  useEffect(() => {
    if (job) {
      // Edit mode: reset form with job data
      form.reset({
        companyName: job.companyName,
        jobTitle: job.jobTitle,
        location: job.location,
        jobType: job.jobType,
        experienceLevel: job.experienceLevel,
        salary: job.salary || "",
        description: job.description,
        requirements: job.requirements,
        howToApply: job.howToApply,
        applyUrl: job.applyUrl,
        companyLogo: job.companyLogo || "",
        externalLinks: job.externalLinks || "",
      });
      setLinks(parseExternalLinks(job.externalLinks));
    } else {
      // Create mode: reset to empty values
      form.reset({
        companyName: "",
        jobTitle: "",
        location: "",
        jobType: "onsite",
        experienceLevel: "fresher",
        salary: "",
        description: "",
        requirements: "",
        howToApply: "",
        applyUrl: "",
        companyLogo: "",
        externalLinks: "",
      });
      setLinks([]);
    }
  }, [job?.id]);

  const createMutation = useMutation({
    mutationFn: async (data: InsertJob) => {
      await apiRequest("POST", "/api/jobs", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      toast({
        title: "Job created",
        description: "The job posting has been created successfully.",
      });
      form.reset();
      setLinks([]); // Clear external links for next job creation
      onSuccess?.();
    },
    onError: (error) => {
      handleAuthError(error);
      toast({
        title: "Error",
        description: "Failed to create job. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: InsertJob) => {
      await apiRequest("PATCH", `/api/jobs/${job!.id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs", job!.id] });
      toast({
        title: "Job updated",
        description: "The job posting has been updated successfully.",
      });
      onSuccess?.();
    },
    onError: (error) => {
      handleAuthError(error);
      toast({
        title: "Error",
        description: "Failed to update job. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addLink = () => {
    setLinks([...links, { type: "", url: "" }]);
  };

  const removeLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index));
  };

  const updateLink = (index: number, field: "type" | "url", value: string) => {
    const updated = [...links];
    updated[index][field] = value;
    setLinks(updated);
  };

  const onSubmit = (data: InsertJob) => {
    // Filter out incomplete links (those without both type and url)
    const validLinks = links.filter(link => link.type && link.url.trim());
    
    const submitData = {
      ...data,
      externalLinks: validLinks.length > 0 ? JSON.stringify(validLinks) : "",
      recommendedJobIds: recommendedJobIds.length > 0 ? JSON.stringify(recommendedJobIds) : "",
      recommendedBlogIds: recommendedBlogIds.length > 0 ? JSON.stringify(recommendedBlogIds) : "",
      isPublic: isPublic ? "true" : "false",
    };
    
    if (isEditing) {
      updateMutation.mutate(submitData);
    } else {
      createMutation.mutate(submitData);
    }
  };

  const handleCancel = () => {
    // Reset links to original job data or empty for create mode
    setLinks(job ? parseExternalLinks(job.externalLinks) : []);
    onSuccess?.();
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Google"
                    {...field}
                    data-testid="input-company-name"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="jobTitle"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Job Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Software Engineer"
                    {...field}
                    data-testid="input-job-title"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Bangalore, India"
                    {...field}
                    data-testid="input-location"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="jobType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Job Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-job-type">
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="onsite">Onsite</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="experienceLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Experience Level</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-experience">
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="fresher">Fresher</SelectItem>
                    <SelectItem value="0-1 years">0-1 Years</SelectItem>
                    <SelectItem value="1-3 years">1-3 Years</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="salary"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Salary (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., ₹3-5 LPA"
                    {...field}
                    value={field.value || ""}
                    data-testid="input-salary"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="companyLogo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Logo URL (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="https://example.com/logo.png"
                    {...field}
                    value={field.value || ""}
                    data-testid="input-logo"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormItem>
            <FormLabel>Job Posting Image (Optional)</FormLabel>
            <FormControl>
              <div className="space-y-2">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2"
                  onClick={() => imageInputRef.current?.click()}
                >
                  <ImageIcon className="h-4 w-4" />
                  Upload Image
                </Button>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        const base64 = event.target?.result as string;
                        setJobImagePreview(base64);
                        form.setValue("jobImage", base64);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
                {jobImagePreview && (
                  <div className="relative w-full h-32 rounded-lg overflow-hidden border">
                    <img src={jobImagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2"
                      onClick={() => {
                        setJobImagePreview(null);
                        form.setValue("jobImage", "");
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                )}
              </div>
            </FormControl>
          </FormItem>
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Job Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Detailed job description..."
                  className="min-h-32"
                  {...field}
                  data-testid="textarea-description"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="requirements"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Requirements</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="List job requirements..."
                  className="min-h-32"
                  {...field}
                  data-testid="textarea-requirements"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="howToApply"
          render={({ field }) => (
            <FormItem>
              <FormLabel>How to Apply</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Instructions for applying..."
                  className="min-h-24"
                  {...field}
                  data-testid="textarea-how-to-apply"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="applyUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Application URL</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://company.com/careers/apply"
                  {...field}
                  data-testid="input-apply-url"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">External Links</h3>
              <p className="text-sm text-muted-foreground">
                Add relevant links like WhatsApp groups, Telegram channels, YouTube videos, etc.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addLink}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Link
            </Button>
          </div>

          {links.length > 0 && (
            <div className="space-y-3">
              {links.map((link, index) => (
                <div key={index} className="flex gap-3 items-start p-4 border rounded-lg">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Link Type</label>
                      <Select
                        value={link.type}
                        onValueChange={(value) => updateLink(index, "type", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="WhatsApp Group">WhatsApp Group</SelectItem>
                          <SelectItem value="Telegram Channel">Telegram Channel</SelectItem>
                          <SelectItem value="YouTube Video">YouTube Video</SelectItem>
                          <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                          <SelectItem value="Discord">Discord</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">URL</label>
                      <Input
                        placeholder="https://..."
                        value={link.url}
                        onChange={(e) => updateLink(index, "url", e.target.value)}
                      />
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLink(index)}
                    className="shrink-0 mt-6"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t pt-6 pb-6">
          <div>
            <h3 className="text-lg font-medium">Visibility</h3>
            <p className="text-sm text-muted-foreground">Make this job visible to all users</p>
          </div>
          <Switch 
            checked={isPublic} 
            onCheckedChange={setIsPublic}
          />
        </div>

        <div className="space-y-4 border-t pt-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Recommended Jobs</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Select up to 3 jobs to show as recommendations
            </p>
            <div className="space-y-2">
              {allJobs?.filter(j => j.id !== job?.id).map((otherJob) => (
                <label key={otherJob.id} className="flex items-center gap-3 p-2 hover:bg-accent rounded cursor-pointer">
                  <Checkbox
                    checked={recommendedJobIds.includes(otherJob.id)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        if (recommendedJobIds.length < 3) {
                          setRecommendedJobIds([...recommendedJobIds, otherJob.id]);
                        } else {
                          toast({
                            title: "Limit reached",
                            description: "You can select up to 3 recommended jobs.",
                            variant: "destructive",
                          });
                        }
                      } else {
                        setRecommendedJobIds(recommendedJobIds.filter(id => id !== otherJob.id));
                      }
                    }}
                  />
                  <div>
                    <p className="font-medium text-sm">{otherJob.jobTitle}</p>
                    <p className="text-xs text-muted-foreground">{otherJob.companyName}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t pt-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Recommended Blogs</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Select up to 2 blog posts to show as recommendations
            </p>
            <div className="space-y-2">
              {blogs?.map((blog) => (
                <label key={blog.id} className="flex items-center gap-3 p-2 hover:bg-accent rounded cursor-pointer">
                  <Checkbox
                    checked={recommendedBlogIds.includes(blog.id)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        if (recommendedBlogIds.length < 2) {
                          setRecommendedBlogIds([...recommendedBlogIds, blog.id]);
                        } else {
                          toast({
                            title: "Limit reached",
                            description: "You can select up to 2 recommended blogs.",
                            variant: "destructive",
                          });
                        }
                      } else {
                        setRecommendedBlogIds(recommendedBlogIds.filter(id => id !== blog.id));
                      }
                    }}
                  />
                  <div>
                    <p className="font-medium text-sm">{blog.title}</p>
                    <p className="text-xs text-muted-foreground">{blog.category}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isPending}
            data-testid="button-cancel"
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isPending} data-testid="button-submit">
            {isPending ? "Saving..." : isEditing ? "Update Job" : "Create Job"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
