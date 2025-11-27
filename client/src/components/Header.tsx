import { Link, useLocation } from "wouter";
import { Search, Briefcase, Building2, Menu, LogOut, Info, BookOpen, Mail, Shield, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";

interface HeaderProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export function Header({ onSearch, searchQuery = "" }: HeaderProps) {
  const [location, navigate] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/check", {
          credentials: "include",
        });
        const data = await response.json();
        setIsAuthenticated(data.isAuthenticated);
      } catch (error) {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, [location]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(localSearch);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      setIsAuthenticated(false);
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout. Please try again.",
        variant: "destructive",
      });
    }
  };

  const navLinks = [
    { path: "/", label: "Jobs", icon: Briefcase },
    { path: "/blog", label: "Resources", icon: BookOpen },
    { path: "/about", label: "About", icon: Info },
    { path: "/contact", label: "Contact", icon: Mail },
    { path: "/privacy-policy", label: "Privacy", icon: Shield },
    { path: "/disclaimer", label: "Disclaimer", icon: FileText },
    { path: "/terms", label: "Terms", icon: FileText },
    ...(isAuthenticated ? [{ path: "/admin", label: "Admin", icon: Building2 }] : []),
  ];

  const NavLinks = () => (
    <>
      {navLinks.map((link) => {
        const Icon = link.icon;
        const isActive = location === link.path;
        return (
          <Link key={link.path} href={link.path}>
            <Button
              variant={isActive ? "secondary" : "ghost"}
              className="gap-2"
              data-testid={`link-${link.label.toLowerCase().replace(" ", "-")}`}
              onClick={() => setMobileOpen(false)}
            >
              <Icon className="h-4 w-4" />
              <span>{link.label}</span>
            </Button>
          </Link>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer" data-testid="link-home">
              <div className="h-9 w-9 rounded-md bg-primary flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold leading-none">Jobs Adda</h1>
                <p className="text-xs text-muted-foreground">Freshers</p>
              </div>
            </div>
          </Link>

          {location === "/" && (
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search jobs, companies..."
                  className="pl-9 w-full"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  data-testid="input-search"
                />
              </div>
            </form>
          )}

          <nav className="hidden md:flex items-center gap-2">
            <NavLinks />
            {isAuthenticated && (
              <Button variant="ghost" className="gap-2" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            )}
          </nav>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-4 mt-6">
                <NavLinks />
                {isAuthenticated && (
                  <Button variant="ghost" className="gap-2" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {location === "/" && (
          <form onSubmit={handleSearchSubmit} className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search jobs, companies..."
                className="pl-9 w-full"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                data-testid="input-search-mobile"
              />
            </div>
          </form>
        )}
      </div>
    </header>
  );
}
