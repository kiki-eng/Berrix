import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/services";
import { Code, Cloud, Zap, Shield, Calendar, Target, Rocket, TrendingUp, Users, Lock, Smartphone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import ScrollToHash from "@/components/ScrollToHash";
import { serviceIcons } from "@/lib/service-icons";

const ACADEMY_URL = "https://thenookhq.vercel.app";

export default function Home() {
  return (
    <>
      <ScrollToHash />
      {/* Hero Section - Dark Theme */}
      <section className="relative container py-24 md:py-32 overflow-hidden min-h-[90vh] flex items-center bg-background">
 {/* Advanced animated background with technical patterns - Green theme */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          
          
          {/* More sophisticated circuit-like lines */}
        </div>
        
        <div className="relative grid lg:grid-cols-2 gap-16 items-center z-10">
          <FadeIn className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-card/50 backdrop-blur-md px-4 py-1.5 text-sm mb-8 shadow-lg">
              <span className="w-2 h-2 bg-primary rounded-full mr-2" />
              <span className="text-foreground font-medium">Trusted by modern businesses</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              <span className="text-foreground">
                Building scalable software
              </span>
              <br />
              <span className="text-pink-600">
                solutions for modern businesses
              </span>
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl max-w-xl leading-relaxed mb-10">
              Custom applications, <span className="text-pink-600 font-medium">Azure cloud</span>, <span className="text-cyan-600 font-medium">automation</span>, <span className="text-pink-600 font-medium">AI</span>, and <span className="text-pink-600 font-semibold">enterprise-grade security</span> designed to solve real business problems with <span className="text-cyan-600 font-semibold">complete data protection</span>.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="shadow-xl hover:shadow-2xl transition-all hover:scale-105 ">
 <Link href="/book-consultation">Book a consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-primary/30 hover:bg-pink-500/10 hover:border-pink-500/50 transition-all backdrop-blur-sm">
                <a href={ACADEMY_URL}>Explore the Academy</a>
              </Button>
            </div>
          </FadeIn>
          
          {/* Advanced Technical Visual Element */}
          <FadeIn delay={0.2} className="hidden lg:block relative">
            <div className="relative">
              {/* Main technical container - Dark theme with green accents */}
              <div className="relative p-8 rounded-3xl bg-card border-2 border-primary/30 shadow-2xl backdrop-blur-xl overflow-hidden">
                
                {/* Multi-green corner gradients */}
                
                {/* Code terminal-like interface */}
                <div className="relative space-y-3 z-10">
                  {/* Enhanced terminal header */}
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-primary/25">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/90 shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/90 shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-green-500/90 shadow-sm" />
                      </div>
                      <span className="text-xs text-muted-foreground ml-2 font-mono font-semibold">thenookhq@azure:~</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">v2.4.1</div>
                  </div>
                  
                  {/* Enhanced code blocks */}
                  <div className="space-y-2.5 font-mono text-sm">
                    <div className="flex items-start gap-3 p-3.5 rounded-lg bg-primary/10 border border-primary/20 backdrop-blur-sm shadow-sm hover:bg-primary/15 transition-colors">
                      <span className="text-pink-600/70 font-bold">$</span>
                      <code className="text-foreground/95 flex-1">az deployment create --template app-service</code>
                    </div>
                    <div className="flex items-start gap-3 p-3.5 rounded-lg bg-primary/10 border border-primary/20 backdrop-blur-sm ml-8 shadow-sm hover:bg-primary/15 transition-colors">
                      <span className="text-pink-600 font-bold">✓</span>
                      <code className="text-foreground/95 flex-1">Deployment successful: client-app-prod</code>
                    </div>
                    <div className="flex items-start gap-3 p-3.5 rounded-lg bg-primary/10 border border-primary/20 backdrop-blur-sm ml-16 shadow-sm hover:bg-primary/15 transition-colors">
                      <span className="text-blue-500 font-bold">→</span>
                      <code className="text-foreground/95 flex-1">Scaling to 10 instances...</code>
                    </div>
                  </div>
                  
                  {/* Enhanced status indicators - Multi-green theme */}
                  <div className="flex items-center gap-6 pt-3 border-t border-primary/30">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-pink-500 shadow-sm" />
                      <span className="text-xs text-muted-foreground font-mono font-semibold">Production</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-sm" />
                      <span className="text-xs text-muted-foreground font-mono font-semibold">Azure</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-sm" />
                      <span className="text-xs text-muted-foreground font-mono font-semibold">Active</span>
                    </div>
                  </div>
                </div>
                
                {/* Enhanced floating technical icons with multi-green gradients */}
                <div className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl backdrop-blur-md border-2 border-pink-500/35 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-20">
                  <Cloud className="w-10 h-10 text-pink-600 group-hover:text-pink-600 transition-colors" />
                </div>
                <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-2xl backdrop-blur-md border-2 border-cyan-400/35 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-20">
                  <Code className="w-10 h-10 text-pink-600 group-hover:text-cyan-600 transition-colors" />
                </div>
                <div className="absolute top-1/2 -right-8 w-16 h-16 rounded-xl backdrop-blur-md border border-pink-500/25 flex items-center justify-center shadow-xl hover:scale-110 transition-transform z-20">
                  <Shield className="w-8 h-8 text-pink-600/90 group-hover:text-pink-600 transition-colors" />
                </div>
              </div>
              
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid - Vitech Studio Style */}
      <section className="container py-24 relative overflow-hidden">
        {/* Background with diagonal green lines like Vitech Studio */}
        
        <div className="relative">
          <FadeIn className="mb-20 text-center">
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-card/50 backdrop-blur-md px-5 py-2 text-sm mb-8 shadow-lg">
              <span className="text-foreground font-semibold">What we <span className="text-pink-600">offer</span></span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              <span className="text-foreground">
                Our Services
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive solutions with <span className="text-pink-600 font-semibold">enterprise-grade security</span> to help your business grow and scale.
            </p>
          </FadeIn>
          <StaggerChildren className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = serviceIcons[service.id] || Code;
              return (
                <StaggerItem key={service.id}>
                  <Link href={`/services/${service.slug}`} className="block group">
                    <Card className="group-hover:shadow-2xl group-hover:border-pink-500/30 transition-all duration-500 cursor-pointer h-full border-2 border-primary/20 bg-card relative overflow-hidden">
                      <CardHeader className="p-6">
                        {/* Circular green icon with two-tone green like Vitech Studio */}
                        <div className="w-16 h-16 rounded-full bg-[#fff0f6] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border-2 border-pink-500/20">
                          <Icon className="w-8 h-8 text-pink-600" strokeWidth={2} />
                        </div>
                        
                        <CardTitle className="text-xl mb-3 font-bold text-foreground group-hover:text-pink-600 transition-colors">{service.title}</CardTitle>
                        <CardDescription className="text-sm text-muted-foreground mb-4 leading-relaxed">
                          {service.shortDescription.split(' ').map((word, idx) => {
                            if (word.includes('Tailored') || word.includes('Azure') || word.includes('Streamline') || word.includes('Secure') || word.includes('Intelligent') || word.includes('Turn')) {
                              return <span key={idx} className="text-pink-600 font-medium">{word} </span>;
                            } else if (word.includes('applications') || word.includes('architecture') || word.includes('workflows') || word.includes('access') || word.includes('automation') || word.includes('data')) {
                              return <span key={idx} className="text-pink-600/90">{word} </span>;
                            } else if (word.includes('scale') || word.includes('secure') || word.includes('reliable') || word.includes('efficient') || word.includes('insights')) {
                              return <span key={idx} className="text-cyan-600/90">{word} </span>;
                            }
                            return <span key={idx}>{word} </span>;
                          })}
                        </CardDescription>
                        <CardDescription className="text-sm text-muted-foreground/80 leading-relaxed">
                          {service.description.split(' ').slice(0, 15).map((word, idx) => {
                            if (word.includes('custom') || word.includes('Azure') || word.includes('Microsoft') || word.includes('modern') || word.includes('automation') || word.includes('data')) {
                              return <span key={idx} className="text-pink-600/70">{word} </span>;
                            } else if (word.includes('scalable') || word.includes('secure') || word.includes('reliable') || word.includes('efficient')) {
                              return <span key={idx} className="text-cyan-600/70">{word} </span>;
                            }
                            return <span key={idx}>{word} </span>;
                          })}
                          <span className="text-muted-foreground/80">...</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 pt-0">
                        <Button asChild variant="outline" className="w-full">
                          <span>Get Started</span>
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Stats with Percentages - Vitech Studio Style */}
      <section className="container py-24 relative overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <FadeIn>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              <span className="text-foreground">Building Scalable Solutions for</span>
              <br />
              <span className="text-pink-600">
                Modern Businesses.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              At <span className="text-pink-600 font-semibold">theNookhq</span>, we combine <span className="text-pink-600 font-medium">senior-level engineering expertise</span> with <span className="text-cyan-600 font-medium">Azure-first architecture</span> and <span className="text-pink-600 font-semibold">security-first design</span> to deliver custom software solutions that solve real business problems. We&apos;re not just developers, we&apos;re your <span className="text-pink-600 font-medium">long-term technology partners</span>, committed to building systems that are <span className="text-pink-600 font-semibold">secure by default</span>, <span className="text-cyan-600 font-medium">scalable</span>, and support your growth.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all">
              <Link href="/#why-thenookhq">Learn more about us</Link>
            </Button>
          </FadeIn>

          {/* Right side - Stats Cards */}
          <div className="grid gap-6">
            <FadeIn delay={0.1}>
              <Card className="border-2 border-primary/20 bg-card p-6 hover:border-primary/30 hover:shadow-xl transition-all duration-500">
                <div className="flex items-center gap-3 mb-3">
                  <Smartphone className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Web &amp; Mobile Apps</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Cross-platform iOS, Android and web applications, from first MVP to App Store and Google Play launch.
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Card className="border-2 border-primary/20 bg-card p-6 hover:border-pink-500/30 hover:shadow-xl transition-all duration-500">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-8 h-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Cloud, Data &amp; <span className="text-pink-600">AI</span></h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Azure cloud, automation, data pipelines and dashboards, and AI solutions that save your team real time.
                </p>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative container py-24 my-24 overflow-hidden">
        {/* Advanced technical background */}
        
        {/* Circuit-like decorative lines */}
        
        <div className="relative max-w-4xl mx-auto">
          <FadeIn className="mb-20 text-center">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-background/70 backdrop-blur-md px-5 py-2 text-sm mb-8 shadow-lg">
              <span className="text-foreground font-semibold">Our process</span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              <span className="text-foreground">
                How It Works
              </span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              A simple, transparent process from consultation to deployment.
            </p>
          </FadeIn>
          <StaggerChildren className="grid gap-6 md:grid-cols-2">
            {[
              {
                step: "01",
                title: "Book a consultation",
                description: "Schedule a free consultation to discuss your needs and challenges.",
                icon: Calendar
              },
              {
                step: "02",
                title: "Define the solution",
                description: "We work with you to design a solution that fits your business goals.",
                icon: Target
              },
              {
                step: "03",
                title: "Build & deploy",
                description: "Our team builds and deploys your solution with regular updates and feedback.",
                icon: Rocket
              },
              {
                step: "04",
                title: "Support & scale",
                description: "Ongoing support and optimization to ensure your solution grows with you.",
                icon: TrendingUp
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.step}>
                  <Card className="border-2 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <Icon className="w-7 h-7 text-pink-600" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-pink-600 mb-1">{item.step}</div>
                          <CardTitle className="text-xl mb-2">{item.title}</CardTitle>
                          <CardDescription className="text-base leading-relaxed">{item.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Why theNookhq */}
      <section id="why-thenookhq" className="container py-24 relative overflow-hidden">
        {/* Advanced background decoration */}
        
        <div className="relative max-w-4xl mx-auto">
          <FadeIn className="mb-20 text-center">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-background/70 backdrop-blur-md px-5 py-2 text-sm mb-8 shadow-lg">
              <span className="text-foreground font-semibold">Why <span className="text-pink-600">choose</span> <span className="text-cyan-600">us</span></span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              <span className="text-foreground">
                Why theNookhq
              </span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              What sets us apart in delivering <span className="text-pink-600 font-medium">software solutions</span>.
            </p>
          </FadeIn>
          
          {/* Company Introduction */}
          <FadeIn delay={0.1} className="mb-16">
            <Card className="border-2 border-primary/20 bg-card p-8 md:p-12 relative overflow-hidden">
              {/* Decorative background elements */}
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                    <Users className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    About theNookhq
                  </h3>
                </div>
                <div className="space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground">
                  <p>
                    <span className="text-foreground font-semibold">theNookhq</span> is a <span className="text-pink-600 font-medium">Toronto-based technology company</span> that designs and builds <span className="text-cyan-600 font-medium">reliable, custom-built software</span>. We partner with businesses to deliver <span className="text-pink-600 font-medium">web and mobile apps</span>, <span className="text-cyan-600 font-medium">cloud infrastructure</span>, <span className="text-pink-600 font-medium">automation</span> and <span className="text-cyan-600 font-medium">AI-powered solutions</span>.
                  </p>
                  <p>
                    Our team specializes in <span className="text-cyan-600 font-medium">custom software</span>, <span className="text-pink-600 font-medium">Microsoft Azure</span>, <span className="text-cyan-600 font-medium">DevOps</span>, <span className="text-pink-600 font-medium">identity and access management</span>, <span className="text-cyan-600 font-medium">automation and AI</span>, <span className="text-pink-600 font-medium">data &amp; business intelligence</span>, and <span className="text-cyan-600 font-medium">data governance &amp; security</span>. Every solution is driven by <span className="text-pink-600 font-medium">real business requirements</span> and built with <span className="text-cyan-600 font-semibold">security-first architecture</span>.
                  </p>
                  <p>
                    Through <a href={ACADEMY_URL} className="text-pink-600 font-semibold underline-offset-4 hover:underline">theNookhq Academy</a>, we also train the next generation of tech talent in cloud, AI, data and software development.
                  </p>
                  <p>
                    We take pride in <span className="text-pink-600 font-medium">transparent communication</span>, <span className="text-cyan-600 font-medium">dependable delivery</span>, and building <span className="text-pink-600 font-semibold">lasting partnerships</span> with the people and organizations we work with.
                  </p>
                </div>
              </div>
            </Card>
          </FadeIn>
          
          <StaggerChildren className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Enterprise-grade security",
                description: "Security is built into every solution from day one. We implement comprehensive data protection, access controls, encryption, and compliance frameworks to keep your data safe.",
                icon: Shield
              },
              {
                title: "Senior-level engineering experience",
                description: "Our engineers build production systems with security and reliability as core principles.",
                icon: Users
              },
              {
                title: "Azure-first architecture",
                description: "We leverage Microsoft Azure's full security capabilities for scalable, secure, and compliant solutions.",
                icon: Cloud
              },
              {
                title: "Data governance & compliance",
                description: "We help you meet regulatory requirements (GDPR, HIPAA, SOC 2) and implement robust data governance frameworks.",
                icon: Lock
              },
              {
                title: "Scalable, maintainable systems",
                description: "We build secure systems that grow with your business and are easy to maintain and monitor.",
                icon: Code
              },
              {
                title: "Long-term partnership mindset",
                description: "We're invested in your success for the long haul, providing ongoing security monitoring and support.",
                icon: Users
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
              <StaggerItem key={item.title}>
                <Card className="border-2 border-primary/15 hover:border-pink-500/30 hover:shadow-xl transition-all duration-500 relative overflow-hidden bg-card group">
                  {/* Technical overlay */}
                  
                  <CardHeader className="pb-4 relative z-10">
                    <div className="flex gap-5">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-500 border border-primary/20 group-hover:border-pink-500/30 shadow-lg">
                        <Icon className="h-7 w-7 text-pink-600 group-hover:text-cyan-600 transition-colors" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2 font-bold group-hover:text-pink-600 transition-colors">
                          {item.title.split(' ').map((word, idx) => {
                            const cleanWord = word.replace(/[.,]/g, '');
                            if (cleanWord === 'Senior-level' || cleanWord === 'Azure-first' || cleanWord === 'Security' || cleanWord === 'Scalable' || cleanWord === 'Long-term') {
                              return <span key={idx} className="text-pink-600">{word} </span>;
                            } else if (cleanWord === 'engineering' || cleanWord === 'architecture' || cleanWord === 'maintainable' || cleanWord === 'partnership') {
                              return <span key={idx} className="text-cyan-600/90">{word} </span>;
                            }
                            return <span key={idx}>{word} </span>;
                          })}
                        </CardTitle>
                        <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                          {item.description.split(' ').map((word, idx) => {
                            const cleanWord = word.toLowerCase().replace(/[.,]/g, '');
                            if (cleanWord.includes('scalable') || cleanWord.includes('secure') || cleanWord.includes('production')) {
                              return <span key={idx} className="text-cyan-600/80">{word} </span>;
                            } else if (cleanWord.includes('experience') || cleanWord.includes('azure') || cleanWord.includes('security')) {
                              return <span key={idx} className="text-pink-600/80">{word} </span>;
                            } else if (cleanWord.includes('systems') || cleanWord.includes('solutions') || cleanWord.includes('partnership')) {
                              return <span key={idx} className="text-pink-600/80">{word} </span>;
                            }
                            return <span key={idx}>{word} </span>;
                          })}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  {/* Corner accent */}
                </Card>
              </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Testimonials Section - Vitech Studio Style */}
      <section className="container py-24 relative overflow-hidden">
        {/* Wavy background pattern */}
        
        <div className="relative">
          <FadeIn className="mb-16 text-center">
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-card/50 backdrop-blur-md px-4 py-1.5 text-sm mb-6">
              <span className="text-pink-600 font-semibold">OUR WORK</span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              <span className="text-foreground">Products we have </span>
              <span className="text-pink-600">
                built.
              </span>
            </h2>
          </FadeIn>
          
          <StaggerChildren className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Klefi",
                type: "Mobile & web marketplace",
                description: "On-demand services app for same-day delivery, auto detailing and vehicle maintenance, with iOS and Android apps, a web app and backend APIs.",
                image: "/work/klefi.jpg",
              },
              {
                name: "750hrs Tracker",
                type: "SaaS platform",
                description: "Time tracking and property management platform for real estate professionals, deployed on Azure.",
                image: "/work/750hrs-tracker.jpg",
              },
              {
                name: "VolunteerBridge",
                type: "NGO web platform",
                description: "Web app connecting volunteers with NGOs, with separate accounts for volunteers and organizations.",
                image: "/work/volunteerbridge.jpg",
              }
            ].map((project) => (
              <StaggerItem key={project.name}>
                <Card className="border-2 border-primary/20 bg-card overflow-hidden h-full hover:border-primary/40 hover:shadow-xl transition-all duration-500">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt={`${project.name} screenshot`} className="w-full aspect-[8/5] object-cover object-top border-b border-primary/20" loading="lazy" />
                  <div className="p-6">
                    <div className="text-xs font-semibold uppercase tracking-wide text-pink-600 mb-2">{project.type}</div>
                    <div className="font-semibold text-foreground text-lg mb-2">{project.name}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="container py-24">
        <FadeIn>
          <div className="relative rounded-3xl bg-[#fff0f6] border-2 border-pink-500/20 p-12 md:p-16 text-center text-foreground overflow-hidden">
            
            
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                Ready to get started?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Book a <span className="font-semibold">free consultation</span> to discuss how we can help solve your <span className="font-semibold">business challenges</span>, or explore theNookhq Academy to start your tech career.
              </p>
              <div className="mt-10">
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <Button asChild size="lg" className="bg-[#111827] text-white hover:bg-[#111827]/90">
                    <Link href="/book-consultation">Book a consultation</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={ACADEMY_URL}>Explore the Academy</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}

