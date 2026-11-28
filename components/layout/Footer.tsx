import Link from "next/link";
import { Briefcase, Users, Calendar } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              A Toronto-based tech academy and software studio. We train people in cloud, AI, data and software development, and build apps and automations for businesses.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-brand" />
              <h4 className="text-sm font-semibold">What we do</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#academy" className="hover:text-foreground transition-colors">
                  Academy
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-foreground transition-colors">
                  Studio services
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-brand" />
              <h4 className="text-sm font-semibold">Company</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#how-it-works" className="hover:text-foreground transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-foreground transition-colors">
                  About theNookhq
                </Link>
              </li>
              <li>
                <Link href="/#work" className="hover:text-foreground transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/berrix-solution/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand" />
              <h4 className="text-sm font-semibold">Get Started</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/book-consultation" className="hover:text-foreground transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  Book Consultation
                </Link>
              </li>
              <li>
                <a href="https://wa.me/14168305630" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} theNookhq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

