"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, Code2, Cloud } from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "Services", href: "/services" },
  { name: "Work", href: "/#work" },
  { name: "Academy", href: "/#academy" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "About", href: "/#about" },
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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={handleLinkClick}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Code2 className="h-5 w-5 text-brand-soft" strokeWidth={2.5} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-tight text-foreground">theNookhq</span>
            <span className="text-xs font-medium text-muted-foreground">Software Studio &amp; Academy</span>
          </span>
        </Link>
        <div className="hidden lg:flex items-center space-x-8">
          {navigation.map((item) => {
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-amber-600",
                  pathname === item.href ? "text-foreground" : "text-foreground/75"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
        <div className="hidden lg:flex">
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
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    handleAnchorClick(e, item.href);
                    handleLinkClick();
                  }}
                  className={cn(
                    "block text-sm font-medium transition-colors hover:text-amber-600 py-2",
                    "text-foreground/80"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
            <Button asChild className="w-full" onClick={handleLinkClick}>
              <Link href="/book-consultation">Book Consultation</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

