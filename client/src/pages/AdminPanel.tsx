import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, Search, Briefcase, BookOpen, MessageSquare, Link as LinkIcon, Mail, Phone, Eye, CheckCircle, Lock, LockOpen } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { formatDistanceToNow } from "date-fns";
import { CreateEditJobForm } from "@/components/CreateEditJobForm";
import { CreateEditBlogForm } from "@/components/CreateEditBlogForm";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Job, BlogPost, ContactSubmission, SocialLink } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function AdminPanel() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [blogSearchQuery, setBlogSearchQuery] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isCreateBlogDialogOpen, setIsCreateBlogDialogOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [deletingJobId, setDeletingJobId] = useState<string | null>(null);
  const [deletingBlogId, setDeletingBlogId] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: jobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const { data: blogs, isLoading: isBlogsLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blogs"],
  });

  const { data: contactSubmissions, isLoading: isContactsLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/contact-submissions"],
  });

  const { data: socialLinks, isLoading: isSocialLinksLoading } = useQuery<SocialLink[]>({
    queryKey: ["/api/social-links"],
  });

  const updateJobVisibilityMutation = useMutation({
    mutationFn: async ({ jobId, isPublic }: { jobId: string; isPublic: string }) => {
      const response = await apiRequest("PATCH", `/api/jobs/${jobId}/visibility`, { isPublic });
      return response.json();
    },
    onSuccess: (updatedJob: Job, variables) => {
      // Update only the specific job in the cache
      const previousJobs = queryClient.getQueryData<Job[]>(["/api/jobs"]);
      if (previousJobs && Array.isArray(previousJobs)) {
        const newJobs = previousJobs.map(j => 
          j.id === updatedJob.id ? updatedJob : j
        );
        queryClient.setQueryData(["/api/jobs"], newJobs);
      }
      
      toast({
        title: updatedJob.isPublic === "true" ? "Published" : "Made Private",
        description: `Job is now ${updatedJob.isPublic === "true" ? "visible to all users" : "hidden from public view"}.`,
      });
    },
    onError: (error) => {
      handleAuthError(error);
      toast({
        title: "Error",
        description: "Failed to update job visibility",
        variant: "destructive",
      });
    },
  });

  const updateBlogVisibilityMutation = useMutation({
    mutationFn: async ({ blogId, isPublic }: { blogId: string; isPublic: string }) => {
      const response = await apiRequest("PATCH", `/api/blogs/${blogId}/visibility`, { isPublic });
      return response.json();
    },
    onSuccess: (updatedBlog: BlogPost, variables) => {
      // Update only the specific blog in the cache
      const previousBlogs = queryClient.getQueryData<BlogPost[]>(["/api/blogs"]);
      if (previousBlogs && Array.isArray(previousBlogs)) {
        const newBlogs = previousBlogs.map(b => 
          b.id === updatedBlog.id ? updatedBlog : b
        );
        queryClient.setQueryData(["/api/blogs"], newBlogs);
      }
      
      toast({
        title: updatedBlog.isPublic === "true" ? "Published" : "Made Private",
        description: `Blog is now ${updatedBlog.isPublic === "true" ? "visible to all users" : "hidden from public view"}.`,
      });
    },
    onError: (error) => {
      handleAuthError(error);
      toast({
        title: "Error",
        description: "Failed to update blog visibility",
        variant: "destructive",
      });
    },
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

  const deleteMutation = useMutation({
    mutationFn: async (jobId: string) => {
      await apiRequest("DELETE", `/api/jobs/${jobId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      toast({
        title: "Job deleted",
        description: "The job posting has been deleted successfully.",
      });
      setDeletingJobId(null);
    },
    onError: (error) => {
      handleAuthError(error);
      toast({
        title: "Error",
        description: "Failed to delete job. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: async (blogId: string) => {
      await apiRequest("DELETE", `/api/blogs/${blogId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      toast({
        title: "Blog post deleted",
        description: "The blog post has been deleted successfully.",
      });
      setDeletingBlogId(null);
    },
    onError: (error) => {
      handleAuthError(error);
      toast({
        title: "Error",
        description: "Failed to delete blog post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredJobs = jobs?.filter(
    (job) =>
      job.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBlogs = blogs?.filter(
    (blog) =>
      blog.title.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
      blog.category.toLowerCase().includes(blogSearchQuery.toLowerCase())
  );

  const handleDelete = (jobId: string) => {
    deleteMutation.mutate(jobId);
  };

  const handleDeleteBlog = (blogId: string) => {
    deleteBlogMutation.mutate(blogId);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
        
        <Tabs defaultValue="jobs" className="w-full">
          <TabsList className="grid w-full max-w-4xl grid-cols-2 md:grid-cols-4 mb-6">
            <TabsTrigger value="jobs" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Jobs
            </TabsTrigger>
            <TabsTrigger value="blogs" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Blog Posts
            </TabsTrigger>
            <TabsTrigger value="contacts" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Contacts
            </TabsTrigger>
            <TabsTrigger value="social-links" className="flex items-center gap-2">
              <LinkIcon className="h-4 w-4" />
              Social Links
            </TabsTrigger>
          </TabsList>

          <TabsContent value="jobs">
            <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <CardTitle className="text-2xl">Job Management</CardTitle>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2" data-testid="button-create-job">
                    <Plus className="h-4 w-4" />
                    Post New Job
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Post New Job</DialogTitle>
                    <DialogDescription>
                      Fill in the details below to create a new job posting.
                    </DialogDescription>
                  </DialogHeader>
                  <CreateEditJobForm
                    onSuccess={() => setIsCreateDialogOpen(false)}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs by title or company..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-admin"
              />
            </div>
          </CardHeader>

          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : filteredJobs && filteredJobs.length > 0 ? (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Job Title</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Posted</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredJobs.map((job) => (
                      <TableRow key={job.id} data-testid={`row-job-${job.id}`}>
                        <TableCell className="font-medium">
                          <Link href={`/jobs/${job.id}`}>
                            <span className="text-blue-600 hover:text-blue-800 hover:underline cursor-pointer transition-colors">
                              {job.jobTitle}
                            </span>
                          </Link>
                        </TableCell>
                        <TableCell>{job.companyName}</TableCell>
                        <TableCell>{job.location}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatDistanceToNow(new Date(job.postedDate), {
                            addSuffix: true,
                          })}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={job.isPublic === "true"}
                              disabled={updateJobVisibilityMutation.isPending}
                              onCheckedChange={(checked) => {
                                const newIsPublic = checked ? "true" : "false";
                                updateJobVisibilityMutation.mutate({
                                  jobId: job.id,
                                  isPublic: newIsPublic,
                                });
                              }}
                            />
                            <span className="text-sm text-muted-foreground">
                              {job.isPublic === "true" ? "Public" : "Private"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Dialog open={editingJob?.id === job.id} onOpenChange={(open) => !open && setEditingJob(null)}>
                              <DialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => setEditingJob(job)}
                                  data-testid={`button-edit-${job.id}`}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle>Edit Job</DialogTitle>
                                  <DialogDescription>
                                    Update the job posting details below.
                                  </DialogDescription>
                                </DialogHeader>
                                <CreateEditJobForm
                                  job={editingJob || undefined}
                                  onSuccess={() => setEditingJob(null)}
                                />
                              </DialogContent>
                            </Dialog>

                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setDeletingJobId(job.id)}
                              data-testid={`button-delete-${job.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12" data-testid="text-no-jobs-admin">
                <p className="text-muted-foreground">No jobs found</p>
              </div>
            )}
          </CardContent>
        </Card>
          </TabsContent>

          <TabsContent value="blogs">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <CardTitle className="text-2xl">Blog Management</CardTitle>
                  <Dialog open={isCreateBlogDialogOpen} onOpenChange={setIsCreateBlogDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Create Blog Post
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Create New Blog Post</DialogTitle>
                        <DialogDescription>
                          Fill in the details below to publish a new blog article.
                        </DialogDescription>
                      </DialogHeader>
                      <CreateEditBlogForm
                        onSuccess={() => setIsCreateBlogDialogOpen(false)}
                      />
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="relative mt-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search blog posts by title or category..."
                    className="pl-9"
                    value={blogSearchQuery}
                    onChange={(e) => setBlogSearchQuery(e.target.value)}
                  />
                </div>
              </CardHeader>

              <CardContent>
                {isBlogsLoading ? (
                  <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : filteredBlogs && filteredBlogs.length > 0 ? (
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Posted</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredBlogs.map((blog) => (
                          <TableRow key={blog.id}>
                            <TableCell className="font-medium max-w-md">
                              <div className="line-clamp-2">{blog.title}</div>
                            </TableCell>
                            <TableCell>{blog.category}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {formatDistanceToNow(new Date(blog.postedDate), {
                                addSuffix: true,
                              })}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={blog.isPublic === "true"}
                                  disabled={updateBlogVisibilityMutation.isPending}
                                  onCheckedChange={(checked) => {
                                    const newIsPublic = checked ? "true" : "false";
                                    updateBlogVisibilityMutation.mutate(
                                      { blogId: blog.id, isPublic: newIsPublic },
                                      {
                                        onSuccess: () => {
                                          toast({
                                            title: checked ? "Published" : "Made Private",
                                            description: `Blog post is now ${checked ? "visible to all users" : "hidden from public view"}.`,
                                          });
                                        },
                                        onError: (error) => {
                                          handleAuthError(error);
                                          toast({ title: "Error", variant: "destructive" });
                                        },
                                      }
                                    );
                                  }}
                                />
                                <span className="text-sm text-muted-foreground">
                                  {blog.isPublic === "true" ? "Public" : "Private"}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setDeletingBlogId(blog.id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No blog posts found</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contacts">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Contact Submissions</CardTitle>
                <p className="text-muted-foreground mt-1">View and manage contact form submissions</p>
              </CardHeader>
              <CardContent>
                {isContactsLoading ? (
                  <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="h-20 w-full" />
                    ))}
                  </div>
                ) : contactSubmissions && contactSubmissions.length > 0 ? (
                  <div className="space-y-4">
                    {contactSubmissions.map((submission) => (
                      <Card key={submission.id} className="border-l-4 border-l-primary">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg flex items-center gap-2">
                                {submission.name}
                                <Badge variant={submission.status === "unread" ? "default" : "secondary"}>
                                  {submission.status}
                                </Badge>
                              </CardTitle>
                              <div className="flex flex-col gap-1 mt-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                  <Mail className="h-4 w-4" />
                                  <a href={`mailto:${submission.email}`} className="hover:underline">
                                    {submission.email}
                                  </a>
                                </div>
                                {submission.phone && (
                                  <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    {submission.phone}
                                  </div>
                                )}
                                <div className="text-xs mt-1">
                                  {formatDistanceToNow(new Date(submission.submittedAt), { addSuffix: true })}
                                </div>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={async () => {
                                try {
                                  await apiRequest("DELETE", `/api/contact-submissions/${submission.id}`);
                                  queryClient.invalidateQueries({ queryKey: ["/api/contact-submissions"] });
                                  toast({ title: "Submission deleted" });
                                } catch (error) {
                                  handleAuthError(error);
                                  toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div>
                              <h4 className="font-semibold">Subject:</h4>
                              <p>{submission.subject}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold">Message:</h4>
                              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{submission.message}</p>
                            </div>
                            <div className="flex gap-2 mt-4">
                              {submission.status === "unread" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={async () => {
                                    try {
                                      await apiRequest("PATCH", `/api/contact-submissions/${submission.id}/status`, { status: "read" });
                                      queryClient.invalidateQueries({ queryKey: ["/api/contact-submissions"] });
                                      toast({ title: "Marked as read" });
                                    } catch (error) {
                                      handleAuthError(error);
                                      toast({ title: "Error", variant: "destructive" });
                                    }
                                  }}
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  Mark as Read
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={async () => {
                                  try {
                                    await apiRequest("PATCH", `/api/contact-submissions/${submission.id}/status`, { status: "responded" });
                                    queryClient.invalidateQueries({ queryKey: ["/api/contact-submissions"] });
                                    toast({ title: "Marked as responded" });
                                  } catch (error) {
                                    handleAuthError(error);
                                    toast({ title: "Error", variant: "destructive" });
                                  }
                                }}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Mark as Responded
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No contact submissions yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social-links">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Connect With Us</CardTitle>
                <p className="text-muted-foreground mt-1">Manage social media links for daily job updates and candidate engagement</p>
              </CardHeader>
              <CardContent>
                {isSocialLinksLoading ? (
                  <div className="space-y-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        try {
                          await apiRequest("POST", "/api/social-links", {
                            platform: formData.get("platform"),
                            url: formData.get("url"),
                            displayName: formData.get("displayName"),
                            isActive: "true",
                          });
                          queryClient.invalidateQueries({ queryKey: ["/api/social-links"] });
                          toast({ title: "Social link saved" });
                          e.currentTarget.reset();
                        } catch (error) {
                          handleAuthError(error);
                          toast({ title: "Error", variant: "destructive" });
                        }
                      }}
                      className="grid gap-4 p-4 border rounded-lg bg-muted/50"
                    >
                      <div>
                        <h3 className="font-semibold">Add/Update Social Link</h3>
                        <p className="text-sm text-muted-foreground">Follow us on social media for daily job updates</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Platform</label>
                          <select name="platform" className="w-full px-3 py-2 border rounded-md text-sm" required>
                            <option value="">Select platform</option>
                            <option value="whatsapp">WhatsApp</option>
                            <option value="telegram">Telegram</option>
                            <option value="youtube">YouTube</option>
                            <option value="linkedin">LinkedIn</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">URL</label>
                          <Input name="url" type="url" placeholder="https://..." required />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Display Name (Optional)</label>
                          <Input name="displayName" placeholder="e.g., Follow us" />
                        </div>
                      </div>
                      <Button type="submit">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Social Link
                      </Button>
                    </form>

                    <div className="space-y-2">
                      {socialLinks && socialLinks.length > 0 ? (
                        socialLinks.map((link) => (
                          <div key={link.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                              <p className="font-semibold capitalize">{link.platform}</p>
                              <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
                                {link.url}
                              </a>
                              {link.displayName && <p className="text-sm text-muted-foreground">{link.displayName}</p>}
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={async () => {
                                try {
                                  await apiRequest("DELETE", `/api/social-links/${link.id}`);
                                  queryClient.invalidateQueries({ queryKey: ["/api/social-links"] });
                                  toast({ title: "Link deleted" });
                                } catch (error) {
                                  handleAuthError(error);
                                  toast({ title: "Error", variant: "destructive" });
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <LinkIcon className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                          <p className="text-muted-foreground">No social links configured</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <AlertDialog
        open={deletingJobId !== null}
        onOpenChange={(open) => !open && setDeletingJobId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the job posting.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingJobId && handleDelete(deletingJobId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={deletingBlogId !== null}
        onOpenChange={(open) => !open && setDeletingBlogId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the blog post.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingBlogId && handleDeleteBlog(deletingBlogId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
