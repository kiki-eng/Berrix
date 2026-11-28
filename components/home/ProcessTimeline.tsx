"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const steps = [
  { title: "Talk to us", description: "Tell us about your project or your learning goals in a free, no-pressure conversation." },
  { title: "Get a clear plan", description: "Businesses get a written scope, timeline and quote. Learners get a recommended track and schedule." },
  { title: "Build and learn", description: "We work in short cycles with regular demos and feedback, so progress is always visible." },
  { title: "Launch and grow", description: "We launch your product or help you earn your certification, then keep supporting your next step." },
];

/** Vertical timeline whose line fills in as the visitor scrolls through it. */
export function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <ol ref={ref} className="relative ml-4 max-w-3xl">
      <span aria-hidden="true" className="absolute left-0 top-2 h-[calc(100%-1rem)] w-0.5 bg-border" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute left-0 top-2 h-[calc(100%-1rem)] w-0.5 origin-top bg-primary"
      />
      {steps.map((step, index) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative pb-12 pl-12 last:pb-0"
        >
          <span className="absolute -left-[17px] top-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-background bg-primary text-sm font-semibold text-primary-foreground">
            {index + 1}
          </span>
          <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{step.description}</p>
        </motion.li>
      ))}
    </ol>
  );
}
