import Link from "next/link";
import { Code, Briefcase, Users, Calendar } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Code className="h-5 w-5 text-brand-soft" strokeWidth={2.5} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-tight text-foreground">theNookhq</span>
                <span className="text-xs font-medium text-muted-foreground">Software Studio &amp; Academy</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              We build apps, automate work, and train the next generation of developers. Based in Toronto, working worldwide.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-brand" />
              <h4 className="text-sm font-semibold">Services</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services" className="hover:text-foreground transition-colors">
                  All Services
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
                <Link href="/#academy" className="hover:text-foreground transition-colors">
                  Academy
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

