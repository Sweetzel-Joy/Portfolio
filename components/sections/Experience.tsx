"use client";

import { motion, useInView, useScroll, useSpring } from "motion/react";
import { Briefcase, ChevronRight, CodeXml, Keyboard } from "lucide-react";
import { useRef } from "react";

import { SectionHeading } from "@/components/sections/SectionHeading";
import { employers, type Employer, type Role } from "@/data/resume";

const ROLE_ICONS = {
  code: CodeXml,
  encode: Keyboard,
} as const;

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          title="Work Experience"
        />

        <div className="mt-6 space-y-20 sm:mt-8">
          {employers.map((employer) => (
            <EmployerGroup key={employer.id} employer={employer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EmployerGroup({ employer }: { employer: Employer }) {
  const railRef = useRef<HTMLDivElement>(null);

  /* The rail fills in step with scroll through the roles. Offsets are set so
     it's empty as the first role arrives and full as the last one settles,
     rather than completing halfway down. */
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 70%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div>
      {/* ---- Employer header ------------------------------------------- */}
      <div className="flex items-start gap-4">
        <span className="glass grid size-12 shrink-0 place-items-center rounded-full">
          <Briefcase className="text-ember-400 size-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-silver-50 text-xl font-semibold tracking-tight sm:text-2xl">
            {employer.name}
          </h3>
          <p className="text-silver-500 mt-1 text-sm">{employer.period}</p>
        </div>
      </div>

      {/* ---- Roles on the rail ----------------------------------------- */}
      <div ref={railRef} className="relative mt-6">
        {/* left-6 is the centre of the header's size-12 (48px) icon tile, so the
            rail reads as descending out of the briefcase. The role dots below
            share the figure. */}
        <div className="absolute top-2 bottom-2 left-6 w-px -translate-x-1/2 bg-white/8">
          <motion.div
            style={{ scaleY }}
            className="bg-ember-500 absolute inset-0 origin-top"
          />
        </div>

        <div className="space-y-8">
          {employer.roles.map((role) => (
            <RoleRow key={role.id} role={role} />
          ))}
        </div>
      </div>
    </div>
  );
}

function RoleRow({ role }: { role: Role }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const Icon = ROLE_ICONS[role.icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      // pl-11 (44px), not the rail's own 24px: the dot spans 20-28px, so this
      // clears it by 16px while giving the bullet text a wider column — fewer
      // wrapped lines is the other half of fitting this section on one screen.
      className="relative pl-11"
    >
      {/* Dot, centred on the rail. top-2 lines it up with the title's cap
          height rather than the flex row's box. */}
      <span
        aria-hidden
        className="bg-ember-400 absolute top-2 left-6 size-2 -translate-x-1/2 rounded-full shadow-[0_0_8px_2px_rgba(232,125,92,0.6)]"
      />

      {/* justify-between pushes the period to the far edge; flex-wrap drops it
          under the title on narrow screens instead of crushing it. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-2.5">
          <Icon className="text-ember-400 size-4 shrink-0" />
          <h4 className="text-silver-50 text-base font-semibold tracking-tight sm:text-lg">
            {role.title}
          </h4>
        </div>
        <span className="border-ember-500/30 bg-ember-500/10 text-ember-300 rounded-full border px-3 py-1 font-mono text-xs">
          {role.period}
        </span>
      </div>

      <ul className="mt-3 space-y-2">
        {role.points.map((point, i) => (
          <li
            key={i}
            className="text-silver-300 flex gap-3 text-sm leading-normal"
          >
            <ChevronRight
              aria-hidden
              className="text-ember-500/70 mt-1 size-3.5 shrink-0"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
