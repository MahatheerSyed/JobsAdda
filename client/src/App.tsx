import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import JobDetailPage from "@/pages/JobDetailPage";
import AboutPage from "@/pages/AboutPage";
import AdminPanel from "@/pages/AdminPanel";
import LoginPage from "@/pages/LoginPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import ContactPage from "@/pages/ContactPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import DisclaimerPage from "@/pages/DisclaimerPage";
import TermsPage from "@/pages/TermsPage";
import NotFound from "@/pages/not-found";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useState } from "react";

function Router() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex flex-col min-h-screen">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />
      <div className="flex-1">
        <Switch>
          <Route path="/">
            {() => <HomePage searchQuery={searchQuery} />}
          </Route>
          <Route path="/jobs/:id" component={JobDetailPage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/blog/:slug" component={BlogPostPage} />
          <Route path="/blog" component={BlogPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/privacy-policy" component={PrivacyPolicyPage} />
          <Route path="/disclaimer" component={DisclaimerPage} />
          <Route path="/terms" component={TermsPage} />
          <Route path="/login" component={LoginPage} />
          <Route path="/admin">
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          </Route>
          <Route component={NotFound} />
        </Switch>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
