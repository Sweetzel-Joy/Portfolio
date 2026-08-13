"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ExternalLink, Lock } from "lucide-react";
import { useMemo, useRef, useState } from "react";

import { scrollToSection } from "@/components/layout/SmoothScrollProvider";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SKILL_ICONS } from "@/components/sections/skill-icons";
import { Badge } from "@/components/ui/badge";
import { projectFilters, projects, type Project } from "@/data/resume";
import { cn } from "@/lib/utils";

/** Two full rows at lg, so every reveal adds a clean set of three-wide rows. */
const PAGE_SIZE = 6;

/**
 * Three per row from lg up. Sized for the list to grow into rather than for its
 * current length — new write-ups slot in beside the existing cards untouched.
 *
 * max-w-6xl px-5 sm:px-8 is the same container the navbar and every other
 * section uses, so the grid's outer edges sit directly under the nav's.
 */
export function Projects() {
  const [shown, setShown] = useState(PAGE_SIZE);
  // null is All — a sentinel string would have to be kept in sync with a label.
  const [active, setActive] = useState<string | null>(null);

  /* Derived from the data, never hardcoded, so the numbers cannot drift out of
     step with the list. Empty deps: both are module-level constants. */
  const counts = useMemo(
    () =>
      projectFilters.map((tag) => ({
        tag,
        count: projects.filter((p) => p.stack.includes(tag)).length,
      })),
    [],
  );

  const filtered = active
    ? projects.filter((p) => p.stack.includes(active))
    : projects;

  const expandable = filtered.length > PAGE_SIZE;
  const allShown = shown >= filtered.length;
  const remaining = filtered.length - shown;

  /* Back to the first page on every filter change, so Show More reveals the
     rest of *that* filter rather than resuming a count from the old list. */
  const select = (tag: string | null) => {
    setActive(tag);
    setShown(PAGE_SIZE);
  };

  const toggle = () => {
    if (!allShown) {
      setShown((n) => Math.min(n + PAGE_SIZE, filtered.length));
      return;
    }

    /* Collapsing drops ~2000px of page height. Without re-anchoring, the
       viewport stays put and the reader lands in Contact with no sense that
       anything closed. Reuses the navbar's smooth-scroll helper. */
    setShown(PAGE_SIZE);
    scrollToSection("#work");
  };

  return (
    <section id="work" className="relative">
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-36">
        <SectionHeading title="Projects" />

        {/* role="group" rather than a toolbar or radiogroup: these are ordinary
            toggle buttons, and aria-pressed already reports which one is on. */}
        <div
          role="group"
          aria-label="Filter projects by technology"
          className="mt-8 flex flex-wrap gap-2"
        >
          <FilterPill
            label="All"
            count={projects.length}
            active={active === null}
            onSelect={() => select(null)}
          />

          {/* A tag matching nothing is skipped, so an edit to the stacks retires
              its pill instead of leaving a dead "(0)" behind. */}
          {counts
            .filter(({ count }) => count > 0)
            .map(({ tag, count }) => (
              <FilterPill
                key={tag}
                label={tag}
                count={count}
                active={active === tag}
                onSelect={() => select(tag)}
              />
            ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, shown).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {expandable && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              onClick={toggle}
              className="border-ember-500 hover:bg-ember-500/10 rounded-none border px-6 py-3 text-sm font-medium text-white transition-colors duration-300"
            >
              {allShown ? "Show Less" : `Show More (${remaining} remaining)`}
            </button>

            {/* aria-live: without it the button's effect is silent — cards just
                appear further down the page with nothing announced. */}
            <p aria-live="polite" className="text-silver-500 text-xs">
              Showing {Math.min(shown, filtered.length)} of {filtered.length}{" "}
              projects
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function FilterPill({
  label,
  count,
  active,
  onSelect,
}: {
  label: string;
  count: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        "rounded-none border px-3 py-1.5 text-xs transition-colors duration-300",
        active
          ? // The filled primary treatment, same as the hero's View Projects.
            "border-ember-500 bg-ember-500 font-medium text-white"
          : "text-silver-300 hover:text-silver-50 border-white/10 bg-white/4 hover:bg-white/10",
      )}
    >
      {label}
      {/* Dimmer, so the number reads as secondary to the label it qualifies.
          On the filled pill it borrows the text colour at reduced alpha —
          text-silver-500 would go muddy against ember. */}
      <span className={cn("ml-1", active ? "text-white/70" : "text-silver-500")}>
        ({count})
      </span>
    </button>
  );
}

/* Shared by both preview states so the live and private cards are the same
   shape to the pixel.
   20/9 is 60% of the 4/3 it replaced: 4/3 gives 0.75w of height, and
   0.6 x 0.75 = 0.45w, which reduces to 20:9. Kept as a ratio so the box scales
   with the card at every breakpoint. */
const PREVIEW_BOX =
  "grid aspect-[20/9] place-items-center border border-white/8 bg-white/[0.02]";

function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const tiltRef = useRef<HTMLDivElement>(null);

  /* Cursor-tracked 3D tilt, written straight to the DOM in the pointer handler
     — routing a purely visual effect through React state would re-render the
     card on every mousemove.
     It lives on an inner node because the outer element's transform belongs to
     Framer Motion's entrance animation; sharing one would make them fight. */
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`;
  };

  const onLeave = () => {
    const el = tiltRef.current;
    if (el) el.style.transform = "";
  };

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn("group", className)}
    >
      <div
        ref={tiltRef}
        className="glass border-glow sheen flex h-full flex-col rounded-none p-5 transition-transform duration-300 ease-out sm:p-6"
      >
        {/* Most of this work is internal employer systems with no public
            address and no shareable screenshot, so those cards show the Private
            placeholder. A project with a `url` gets a live link in the same box
            instead — same shape either way, so the grid stays even. */}
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            // Named group: the card's outer element already claims the plain
            // `group`, so an unnamed one here would be ambiguous.
            className={cn(
              PREVIEW_BOX,
              "group/live hover:border-ember-500/50 relative overflow-hidden transition-colors duration-300",
              // Only tint the empty box; with a screenshot behind it, the
              // scrim below does this job instead.
              !project.image && "hover:bg-white/[0.04]",
            )}
          >
            {project.image && (
              <>
                {/* alt="" — the link's own text already names the destination,
                    so announcing the screenshot too would just be noise. */}
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover/live:scale-105"
                />
                {/* The label has to stay legible over an arbitrary photo, so it
                    gets a scrim rather than trusting the image to be dark. It
                    lifts on hover, which is what reveals the shot properly. */}
                <div className="bg-void/55 group-hover/live:bg-void/20 absolute inset-0 transition-colors duration-300" />
              </>
            )}

            {/* relative: sits above the image and scrim, both absolute. */}
            <div className="relative text-center">
              <ExternalLink
                aria-hidden
                className="text-ember-400 mx-auto size-6"
              />
              <p className="text-silver-400 group-hover/live:text-silver-50 mt-2 text-[11px] tracking-[0.2em] uppercase transition-colors duration-300">
                View Live Site
              </p>
            </div>
          </a>
        ) : (
          <div className={PREVIEW_BOX}>
            <div className="text-center">
              <Lock aria-hidden className="text-ember-400 mx-auto size-6" />
              <p className="text-silver-500 mt-2 text-[11px] tracking-[0.2em] uppercase">
                Private
              </p>
            </div>
          </div>
        )}

        {/* mt-5 is the gap below the preview box and belongs to whichever
            element leads — the title, since it comes first. */}
        <h3 className="text-silver-50 font-display mt-5 text-lg font-semibold tracking-tight sm:text-xl">
          {project.title}
        </h3>

        {/* mt-3 keeps the badges tight to the title they describe, and matches
            the summary below for an even rhythm under the heading. */}
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => {
            const Icon = SKILL_ICONS[tech];

            return (
              <Badge
                key={tech}
                variant="outline"
                className={cn(
                  "text-silver-300 h-auto rounded-full border-white/10 bg-white/4 px-2.5 py-1 text-xs font-normal",
                  // Badge's base sets [&>svg]:size-3!, a touch small beside the
                  // label; the ! means only another important utility beats it.
                  "[&>svg]:size-3.5!",
                )}
              >
                {Icon && <Icon className="text-ember-400" />}
                {tech}
              </Badge>
            );
          })}
        </div>

        <p className="text-silver-400 mt-3 text-sm leading-relaxed">
          {project.summary}
        </p>
      </div>
    </motion.article>
  );
}
