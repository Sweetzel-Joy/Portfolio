"use client";

import { ArrowUp } from "lucide-react";

import { scrollToTop } from "@/components/layout/SmoothScrollProvider";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CARD_CHANNELS } from "@/components/sections/contact-channels";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TechStrip } from "@/components/sections/TechStrip";
import { contactChannelsLead, contactIntro, profile } from "@/data/resume";
import { cn } from "@/lib/utils";

export function Contact() {
  return (
    // No bottom padding: the TechStrip at the end is flush to the page edge and
    // is what closes the page out. overflow-hidden clips the bloom below.
    <footer id="contact" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Bloom rising from the bottom edge — closes the page on light. */}
      <div className="glow-radial pointer-events-none absolute -bottom-40 left-1/2 h-[560px] w-[min(120vw,1100px)] -translate-x-1/2 opacity-50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ---- Left: heading and the CV download --------------------- */}
          <div>
            {/* The rule bleeds off the left edge of the window. inline-flex
                shrinks the wrapper to the word, right-full puts the rule's
                right edge at the word's left edge, and 50vw runs it past the
                container — which can't be done with a fixed offset because the
                container is mx-auto and its gutter changes with viewport width.
                The footer's overflow-hidden clips the overhang. */}
            <Reveal direction="up">
              <div className="relative mb-6 inline-flex items-center">
                <span
                  aria-hidden
                  className="bg-ember-500 absolute top-1/2 right-full mr-5 h-px w-[50vw]"
                />
                <span className="text-silver-200 text-base">Contacts</span>
              </div>
            </Reveal>

            <SectionHeading
              title="Have a project? Let's talk!"
              // max-w in ch breaks it across two lines as in the reference; the
              // global text-wrap:balance on h2 evens the two out.
              titleClassName="max-w-[16ch] text-[clamp(2.2rem,6vw,4rem)] leading-[1.05]"
            />

            <Reveal direction="up" delay={0.15}>
              <p className="text-silver-400 mt-8 max-w-md text-base leading-relaxed">
                {contactIntro}
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.25}>
              <a
                href={profile.resume}
                download
                className="bg-ember-500 hover:bg-ember-400 mt-10 inline-block rounded-none px-9 py-3.5 text-base font-semibold text-white transition-colors duration-300"
              >
                Download CV
              </a>
            </Reveal>
          </div>

          {/* ---- Right: the ways to reach out -------------------------- */}
          <div>
            <Reveal direction="up">
              <p className="text-silver-400 mb-6 text-base leading-relaxed">
                {contactChannelsLead}
              </p>
            </Reveal>

            <RevealGroup
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              stagger={0.08}
            >
              {CARD_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                const inner = (
                  <div className="glass border-glow flex h-full items-start gap-3 rounded-none p-5">
                    {/* The tile is back. It was dropped when these were small
                      one-line rows; at this size a bare 16px glyph no longer
                      balances three lines of text beside it. */}
                    <span className="bg-ember-500/10 border-ember-500/20 grid size-11 shrink-0 place-items-center rounded-xl border">
                      <Icon className="text-ember-400 size-5" />
                    </span>

                    {/* No `break-words` on the value: it let the browser break
                      at whatever character overflowed, stranding the last
                      letter of the email on its own line. Without it the only
                      break opportunities are real ones — spaces, hyphens, and
                      the <wbr> after the @ (see BreakableValue). */}
                    <div className="min-w-0">
                      <p className="text-silver-500 text-[11px] font-semibold tracking-[0.15em] uppercase">
                        {channel.label}
                      </p>
                      <p className="text-silver-100 mt-1.5 text-base font-semibold">
                        <BreakableValue value={channel.value} />
                      </p>
                      <p className="text-silver-500 mt-1 text-xs">
                        {channel.hint}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <RevealItem
                    key={channel.label}
                    className={cn("h-full", channel.wide && "sm:col-span-2")}
                  >
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={
                          channel.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          channel.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        aria-label={`${channel.label}: ${channel.value}`}
                        className="block h-full transition-transform duration-300 hover:-translate-y-1"
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </div>

        {/* Footer bar */}
        {/* pt/pb split rather than py: pb stops at 24px because the TechStrip
            band sits immediately below, and the copyright pressing against it
            would read as a collision rather than as tightening. */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 border-t border-white/8 pt-4 pb-6 sm:flex-row">
          <p className="text-silver-600 text-xs">
            © {new Date().getFullYear()} {profile.fullName}. All rights
            reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="glass text-silver-300 hover:text-silver-50 group flex items-center gap-2 rounded-full px-4 py-2 text-xs transition-colors"
          >
            Back to top
            <ArrowUp className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Full-bleed, so it sits outside the max-w-6xl container above — its own
          inner ul keeps the labels on that same grid. */}
      <TechStrip pinned={false} />
    </footer>
  );
}

/**
 * Emails contain no spaces, so the browser breaks them at whatever character
 * overflows and strands a letter on line two. A <wbr> after the @ gives it a
 * sensible place to break instead. A no-op for every other value.
 */
function BreakableValue({ value }: { value: string }) {
  const at = value.indexOf("@");
  if (at === -1) return <>{value}</>;

  return (
    <>
      {value.slice(0, at + 1)}
      <wbr />
      {value.slice(at + 1)}
    </>
  );
}
