"use client";

import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { SKILL_ICONS } from "@/components/sections/skill-icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillGroups } from "@/data/resume";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title="Skills" />

        <RevealGroup
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {skillGroups.map((group) => (
            <RevealItem key={group.title} className="h-full">
              <Card className="glass border-glow h-full rounded-none border-0 bg-transparent ring-0 [--card-spacing:--spacing(6)]">
                <CardHeader className="px-6">
                  <CardTitle className="text-silver-50 text-lg font-semibold tracking-tight">
                    {group.title}
                  </CardTitle>
                  <p className="text-silver-500 mt-1 text-sm leading-relaxed">
                    {group.blurb}
                  </p>
                </CardHeader>

                <CardContent className="px-6">
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const Icon = SKILL_ICONS[skill];

                      return (
                        <Badge
                          key={skill}
                          variant="outline"
                          className={cn(
                            "h-auto rounded-full border-white/10 bg-white/4 px-3 py-1 text-sm font-normal",
                            "text-silver-200 transition-all duration-300",
                            "hover:border-white/30 hover:bg-white/10 hover:text-silver-50",
                            "hover:shadow-[0_0_20px_-6px_rgba(245,245,247,0.5)]",
                            // Badge's base sets [&>svg]:size-3!, a touch small
                            // against the label; the ! means it can only be
                            // beaten by another important utility.
                            "[&>svg]:size-4!",
                          )}
                        >
                          {/* Undefined for any skill not in the map, so a new
                              entry in skillGroups degrades to text-only. */}
                          {Icon && <Icon className="text-ember-400" />}
                          {skill}
                        </Badge>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
