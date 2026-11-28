import Link from "next/link";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";
import { serviceIcons } from "@/lib/service-icons";
import ScrollToHash from "@/components/ScrollToHash";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { Hero } from "@/components/home/Hero";
import { AcademyTracks } from "@/components/home/AcademyTracks";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { Marquee } from "@/components/motion/Marquee";
import { ArrowRight, Building2, Check, Code, User, Users } from "lucide-react";

const ACADEMY_URL = "https://thenookhq.vercel.app/programs";
const WHATSAPP_URL = "https://wa.me/14168305630";

const technologies = [
  "Microsoft Azure",
  "AWS",
  "GitHub Copilot",
  "Azure OpenAI",
  "Power BI",
  "Databricks",
  "Python",
  "SQL",
  "React",
  "React Native",
  ".NET",
  "Node.js",
  "DevOps",
  "AZ-900",
  "AZ-204",
  "AI-900",
  "PL-300",
];

const formats = [
  {
    title: "Cohorts",
    description: "Learn alongside a small group on a structured schedule, with live sessions, projects and mentorship.",
    icon: Users,
    tint: "bg-nook-yellow-soft text-nook-yellow-dark",
  },
  {
    title: "1-on-1 tutoring",
    description: "Personal sessions built around your coursework, certification exam or career goal.",
    icon: User,
    tint: "bg-nook-pink-soft text-nook-pink",
  },
  {
    title: "Team training",
    description: "Upskill your staff in cloud, AI, GitHub Copilot or data with training tailored to your organization.",
    icon: Building2,
    tint: "bg-nook-cyan-soft text-nook-cyan",
  },
];

const tints = [
  "bg-nook-yellow-soft text-nook-yellow-dark",
  "bg-nook-pink-soft text-nook-pink",
  "bg-nook-cyan-soft text-nook-cyan",
];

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
    description: "Time tracking and property management platform for real estate professionals, deployed on Azure.",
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

const reasons = [
  "Taught by practitioners who build real products for real clients",
  "Hands-on labs and projects, not just slides",
  "Certification-focused preparation for Microsoft, AWS and GitHub exams",
  "Clear quotes and honest timelines for every client project",
  "You own your code, accounts and documentation",
  "Based in Toronto, working with learners and clients worldwide",
];

function SectionHeading({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return (
    <FadeIn className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand">{label}</p>
      <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="text-lg leading-relaxed text-muted-foreground">{children}</p>}
    </FadeIn>
  );
}

export default function Home() {
  return (
    <>
      <ScrollToHash />
      <Hero />

      {/* Technologies marquee */}
      <section className="border-b border-border bg-card py-5" aria-label="Technologies and certifications we teach and use">
        <Marquee items={technologies} />
      </section>

      {/* Academy */}
      <section id="academy" className="scroll-mt-16 border-b border-border">
        <div className="container py-20 md:py-28">
          <SectionHeading label="theNookhq Academy" title="Training for the jobs tech actually needs">
            Whether you are starting out, switching careers, or preparing for a certification, our
            tracks combine live teaching with hands-on projects so you can prove what you know.
          </SectionHeading>

          <StaggerChildren className="mb-14 grid gap-5 md:grid-cols-3">
            {formats.map((format) => {
              const Icon = format.icon;
              return (
                <StaggerItem key={format.title}>
                  <div className="h-full rounded-xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
                    <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg ${format.tint}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mb-2 text-lg font-semibold">{format.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{format.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>

          <FadeIn>
            <AcademyTracks academyUrl={ACADEMY_URL} contactUrl={WHATSAPP_URL} />
          </FadeIn>
        </div>
      </section>

      {/* Studio services */}
      <section id="services" className="scroll-mt-16 border-b border-border bg-card">
        <div className="container py-20 md:py-28">
          <SectionHeading label="theNookhq Studio" title="Software and AI services for businesses">
            From a first app to automating the work your team repeats every day, we design, build
            and support software that fits how your business runs.
          </SectionHeading>
          <StaggerChildren className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.id] || Code;
              return (
                <StaggerItem key={service.id} className="h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/25"
                  >
                    <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg ${tints[index % tints.length]}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{service.shortDescription}</p>
                    <span className="inline-flex items-center text-sm font-medium">
                      Learn more
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="scroll-mt-16 border-b border-border">
        <div className="container py-20 md:py-28">
          <SectionHeading label="Selected work" title="Products we have built">
            A few of the web and mobile products our studio has designed, built and shipped.
          </SectionHeading>
          <StaggerChildren className="grid gap-6 md:grid-cols-3">
            {work.map((project) => (
              <StaggerItem key={project.name} className="h-full">
                <article className="group h-full overflow-hidden rounded-xl border border-border bg-card">
                  <div className="overflow-hidden border-b border-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      className="aspect-[8/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand">{project.type}</p>
                    <h3 className="mb-2 text-lg font-semibold">{project.name}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-foreground/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-16 border-b border-border bg-card">
        <div className="container grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading label="How it works" title="A simple, transparent process">
              The same clear steps whether you are a business starting a project or a learner joining
              the Academy.
            </SectionHeading>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-16 border-b border-border">
        <div className="container grid gap-12 py-20 md:py-28 lg:grid-cols-2">
          <FadeIn className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand">About us</p>
            <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">About theNookhq</h2>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                theNookhq is a Toronto-based technology company with two sides: an Academy that
                trains people for careers and certifications in cloud, AI, data and software
                development, and a Studio that builds apps, automations and AI solutions for
                businesses.
              </p>
              <p>
                Our team of engineers, data specialists and instructors brings real project
                experience into every class and every client engagement. What we teach is what we
                use, and what we build, we explain.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h3 className="mb-5 text-lg font-semibold">Why people choose us</h3>
            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
              {reasons.map((reason) => (
                <li key={reason} className="flex gap-4 p-5">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" />
                  <span className="text-foreground/90">{reason}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20 md:py-24">
        <FadeIn>
          <div className="rounded-2xl border border-nook-yellow/40 bg-nook-yellow-soft px-8 py-14 text-center md:px-16">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Ready to start?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-foreground/75">
              Join the next Academy cohort, book a tutoring session, or tell us about the app,
              automation or AI project your business needs.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={ACADEMY_URL} target="_blank" rel="noopener noreferrer">Apply to the Academy</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-card">
                <Link href="/book-consultation">Book a consultation</Link>
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
