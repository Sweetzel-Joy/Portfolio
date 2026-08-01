import { Mail, MapPin, Phone } from "lucide-react";

import { GithubMark } from "@/components/icons/GithubMark";
import { LinkedinMark } from "@/components/icons/LinkedinMark";
import { contact } from "@/data/resume";

/**
 * The five ways to reach out, rendered by both About and Contact.
 *
 * Shared rather than duplicated so a changed phone number or handle only has to
 * be edited in data/resume.ts once. Each section styles them itself — a bare
 * divider strip in About, tiled cards in Contact — so only the data lives here.
 *
 * `hint` is the muted third line on the Contact cards. Deliberately kept to
 * things that are true by construction: no office hours or response times,
 * which would be claims about availability nobody has verified.
 *
 * Not in data/resume.ts because these reference icon *components*; that file is
 * deliberately kept to plain strings.
 */
export const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    hint: "Send me an email anytime",
  },
  {
    icon: Phone,
    label: "Phone",
    value: contact.phone,
    href: `tel:${contact.phoneHref}`,
    hint: "Call or text",
  },
  {
    icon: GithubMark,
    label: "GitHub",
    value: contact.githubHandle,
    href: contact.github,
    hint: "Browse my code",
  },
  {
    icon: LinkedinMark,
    label: "LinkedIn",
    value: contact.linkedinHandle,
    href: contact.linkedin,
    hint: "Connect with me professionally",
  },
  {
    icon: MapPin,
    label: "Location",
    value: contact.locationShort,
    href: null,
    hint: "Based in the Philippines",
  },
] as const;

/**
 * Contact renders a card per channel except GitHub — the hero badge and the
 * About strip already carry it.
 *
 * `wide` marks the two whose values are too long for a half-width cell: the
 * email (27 chars) and the location (31). They span both columns so the value
 * stays on one line rather than breaking mid-word.
 */
export const CARD_CHANNELS = CHANNELS.filter(
  (channel) => channel.label !== "GitHub",
).map((channel) => ({
  ...channel,
  wide: channel.label === "Email" || channel.label === "Location",
}));
