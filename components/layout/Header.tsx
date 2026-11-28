"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

const ACADEMY_URL = "https://thenookhq.vercel.app";
import { useState } from "react";

const navigation = [
  { name: "Services", href: "/services" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "About", href: "/#why-thenookhq" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const id = href.substring(2);
      handleLinkClick();
      
      // If we're on the home page, just scroll
      if (pathname === "/") {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        // If we're on a different page, navigate to home with hash
        // The ScrollToHash component on the home page will handle scrolling
        router.push(`/#${id}`);
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/90 shadow-lg">
      <nav className="container flex h-16 items-center justify-between">
        <Logo onClick={handleLinkClick} />
        <div className="hidden lg:flex items-center space-x-8">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href.startsWith("/#") && pathname === "/");
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-pink-600",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="outline">
            <a href={ACADEMY_URL}>Explore the Academy</a>
          </Button>
          <Button asChild>
            <Link href="/book-consultation">Book Consultation</Link>
          </Button>
        </div>
        <div className="lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-background">
          <div className="container py-4 space-y-4">
            {navigation.map((item) => {
              const isActive = pathname === item.href || (item.href.startsWith("/#") && pathname === "/");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    handleAnchorClick(e, item.href);
                    handleLinkClick();
                  }}
                  className={cn(
                    "block text-sm font-medium transition-colors hover:text-pink-600 py-2",
                    isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
            <Button asChild variant="outline" className="w-full" onClick={handleLinkClick}>
              <a href={ACADEMY_URL}>Explore the Academy</a>
            </Button>
            <Button asChild className="w-full" onClick={handleLinkClick}>
              <Link href="/book-consultation">Book Consultation</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

