import Link from "next/link";
import { Briefcase, Users, Calendar } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Building scalable software solutions for modern businesses.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-pink-600" />
              <h4 className="text-sm font-semibold">Services</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services" className="hover:text-pink-600 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500/60" />
                  All Services
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-pink-600" />
              <h4 className="text-sm font-semibold">Company</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#how-it-works" className="hover:text-cyan-600 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#why-thenookhq" className="hover:text-pink-600 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500/60" />
                  Why theNookhq
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-pink-600" />
              <h4 className="text-sm font-semibold">Get Started</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/book-consultation" className="hover:text-pink-600 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  Book Consultation
                </Link>
              </li>
              <li>
                <a href="https://thenookhq.vercel.app" className="hover:text-pink-600 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                  Explore the Academy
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

