"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, Workflow } from "lucide-react";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-border">
      <div className="container grid gap-14 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
        <motion.div
          className="max-w-xl"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p variants={item} className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand">
            Tech academy &amp; software studio · Toronto
          </motion.p>
          <motion.h1
            variants={item}
            className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            We train tech talent and build software that works.
          </motion.h1>
          <motion.p variants={item} className="mb-10 text-lg leading-relaxed text-muted-foreground">
            theNookhq helps people launch and grow their tech careers through hands-on training in
            cloud, AI, data and software development, and helps businesses build apps, automate
            work and adopt AI.
          </motion.p>
          <motion.div variants={item} className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#academy">Explore the Academy</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/book-consultation">Work with us</Link>
            </Button>
          </motion.div>
        </motion.div>

        <div className="relative">
          <motion.figure
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-border bg-card p-3 shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/work/klefi.jpg"
              alt="Klefi on-demand services app, built by theNookhq"
              className="w-full rounded-xl border border-border"
            />
          </motion.figure>

          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="absolute -bottom-6 -left-4 hidden items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-md sm:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-nook-pink-soft">
              <GraduationCap className="h-5 w-5 text-nook-pink" />
            </span>
            <span className="text-sm">
              <span className="block font-semibold">Academy tracks</span>
              <span className="text-muted-foreground">Cloud · AI · Data · Software</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute -right-3 -top-5 hidden items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-md sm:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-nook-cyan-soft">
              <Workflow className="h-5 w-5 text-nook-cyan" />
            </span>
            <span className="text-sm">
              <span className="block font-semibold">Studio</span>
              <span className="text-muted-foreground">Apps · Automation · AI</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
