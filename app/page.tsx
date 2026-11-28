import Link from "next/link";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";
import { serviceIcons } from "@/lib/service-icons";
import ScrollToHash from "@/components/ScrollToHash";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Code,
  GraduationCap,
  Users,
} from "lucide-react";

const ACADEMY_URL = "https://thenookhq.vercel.app/programs";
const WHATSAPP_URL = "https://wa.me/14168305630";

const work = [
  {
    name: "Klefi",
    type: "Mobile & web marketplace",
    description:
      "On-demand services app for same-day delivery, auto detailing and vehicle maintenance, with iOS and Android apps, a web app and backend APIs.",
    image: "/work/klefi.jpg",
    tags: ["React Native", "React", ".NET"],
  },
  {
    name: "750hrs Tracker",
    type: "SaaS platform",
    description:
      "Time tracking and property management platform for real estate professionals, deployed on Azure.",
    image: "/work/750hrs-tracker.jpg",
    tags: ["React", ".NET Core", "SQL Server"],
  },
  {
    name: "VolunteerBridge",
    type: "NGO web platform",
    description:
      "Web app connecting volunteers with NGOs, with separate accounts for volunteers and organizations to post and manage opportunities.",
    image: "/work/volunteerbridge.jpg",
    tags: ["Web app", "JavaScript"],
  },
];

const academy = [
  {
    title: "Cohort bootcamp",
    description:
      "Small-group programs that take you from fundamentals to building and deploying full projects, with mentorship and code reviews.",
    icon: Users,
  },
  {
    title: "1-on-1 tutoring",
    description:
      "Personal sessions for CS students and self-learners: coursework, assignments, debugging, and concepts explained until they click.",
    icon: BookOpen,
  },
  {
    title: "Interview & career prep",
    description:
      "Mock technical interviews, portfolio and resume reviews, and guidance on landing your first developer role.",
    icon: Briefcase,
  },
];

const steps = [
  { title: "Free consultation", description: "We talk through your goals, users and budget, with no commitment." },
  { title: "Clear plan & quote", description: "You get a written scope, timeline and price before any work starts." },
  { title: "Build in the open", description: "Regular demos and updates, so you see progress and can steer early." },
  { title: "Launch & support", description: "We deploy, hand over documentation, and stay on for support and improvements." },
];

const reasons = [
  "Senior engineering experience from enterprise teams, applied to businesses of every size",
  "Microsoft Certified: Azure Developer Associate",
  "Clear quotes and honest timelines, agreed before work starts",
  "You own your code, accounts and documentation",
  "Security and reliability built in from day one",
  "Teaching mindset: we explain what we build so your team understands it",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-wider text-brand mb-3">{children}</p>
  );
}

export default function Home() {
  return (
    <>
      <ScrollToHash />

      {/* Hero */}
      <section className="border-b border-border">
        <div className="container py-20 md:py-28 grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="max-w-xl">
            <SectionLabel>Software studio &amp; tech academy · Toronto</SectionLabel>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.08] mb-6">
              We build apps, automate work, and train developers.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              theNookhq builds mobile and web apps, automations and data dashboards for
              businesses, and runs tutoring and cohort programs for people starting their
              software careers.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/book-consultation">Book a free consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/#academy">Learn with us</Link>
              </Button>
            </div>
          </div>

          <figure className="rounded-2xl border border-border bg-card p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/work/klefi.jpg"
              alt="Klefi on-demand services app, built by theNookhq"
              className="w-full rounded-xl border border-border"
            />
            <figcaption className="flex items-center justify-between gap-4 px-2 pt-3 text-sm text-muted-foreground">
              <span>
                <span className="font-semibold text-foreground">Klefi</span> · mobile &amp; web marketplace
              </span>
              <Link href="/#work" className="font-medium text-brand hover:underline underline-offset-4">
                See our work
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Credibility strip */}
      <section className="bg-secondary border-b border-border">
        <div className="container py-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-sm text-muted-foreground">
          <span>Engineering experience from teams at</span>
          <span className="font-semibold text-foreground tracking-wide">
            Amazon · JFE Shoji Power Canada · Decagon
          </span>
          <span className="font-medium text-foreground">Microsoft Certified: Azure Developer</span>
        </div>
      </section>

      {/* Services */}
      <section className="bg-card border-b border-border">
        <div className="container py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionLabel>What we do</SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Services for businesses</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From a first app to automating the work your team repeats every day, we design,
              build and support software that fits how your business runs.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = serviceIcons[service.id] || Code;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col rounded-xl border border-border bg-background p-6 transition-colors hover:border-foreground/30"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft">
                    <Icon className="h-5 w-5 text-brand" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-foreground">
                    Learn more
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="border-b border-border scroll-mt-16">
        <div className="container py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Products we have built</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A few of the web and mobile products our team has designed, built and shipped.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {work.map((project) => (
              <article key={project.name} className="overflow-hidden rounded-xl border border-border bg-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  className="aspect-[8/5] w-full border-b border-border object-cover object-top"
                  loading="lazy"
                />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand mb-2">{project.type}</p>
                  <h3 className="text-lg font-semibold mb-2">{project.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-foreground/80">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academy */}
      <section id="academy" className="bg-card border-b border-border scroll-mt-16">
        <div className="container py-20 md:py-24 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="max-w-xl">
            <SectionLabel>
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4" /> theNookhq Academy
              </span>
            </SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Start your software career with us
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Learn from engineers who build real products for real clients. Whether you are a
              complete beginner, a computer science student, or preparing for your first tech job,
              we teach the same tools and practices we use in production.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={ACADEMY_URL} target="_blank" rel="noopener noreferrer">Apply for the next cohort</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Book a tutoring session</a>
              </Button>
            </div>
          </div>
          <div className="grid gap-4">
            {academy.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-5 rounded-xl border border-border bg-background p-6">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-brand-soft">
                    <Icon className="h-5 w-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-b border-border scroll-mt-16">
        <div className="container py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">A simple, transparent process</h2>
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-border bg-card p-6">
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-card border-b border-border scroll-mt-16">
        <div className="container py-20 md:py-24 grid gap-12 lg:grid-cols-2">
          <div className="max-w-xl">
            <SectionLabel>About us</SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">About theNookhq</h2>
            <div className="space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground">
              <p>
                theNookhq is a Toronto-based software studio and tech academy. We help businesses
                turn ideas into working products, from mobile and web apps to workflow automation,
                cloud infrastructure and data dashboards.
              </p>
              <p>
                We are led by a senior software engineer with enterprise experience at companies
                including Amazon and JFE Shoji Power Canada. That same production experience shapes
                how we build for clients and how we teach.
              </p>
              <p>
                Alongside client work, theNookhq Academy trains new developers through cohorts,
                1-on-1 tutoring and career preparation.
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-5">Why work with us</h3>
            <ul className="divide-y divide-border rounded-xl border border-border bg-background">
              {reasons.map((reason) => (
                <li key={reason} className="flex gap-4 p-5">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" />
                  <span className="text-foreground/90">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20 md:py-24">
        <div className="rounded-2xl bg-primary px-8 py-14 text-center text-primary-foreground md:px-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Ready to get started?</h2>
          <p className="mx-auto max-w-2xl text-lg text-primary-foreground/75 leading-relaxed mb-8">
            Book a free consultation to talk about your app, automation or data project, or
            message us about tutoring and our next cohort.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90">
              <Link href="/book-consultation">Book a free consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
