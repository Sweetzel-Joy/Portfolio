import {
  SiApachecouchdb,
  SiBootstrap,
  SiClaude,
  SiCss,
  SiExpress,
  SiGithub,
  SiGitlab,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiLazarus,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPerplexity,
  SiPhp,
  SiReact,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
  SiVuetify,
  SiYarn,
} from "@icons-pack/react-simple-icons";
import {
  Database,
  FileCode,
  FileSpreadsheet,
  FileText,
  Sparkles,
} from "lucide-react";
import type { ComponentType } from "react";

/**
 * Brand mark for each skill in `skillGroups`, and for each entry in a project's
 * `stack` — Projects renders the same badges, so both draw from this one map.
 *
 * Keys must match those strings verbatim — a mismatch silently renders the badge
 * without an icon rather than failing, so they're worth double-checking.
 *
 * Not in data/resume.ts for the same reason as contact-channels.ts: these are
 * icon *components*, and that file is deliberately kept to plain strings.
 *
 * Simple Icons defaults `color` to currentColor, so the ember tint is applied by
 * the consumer via a text-* class rather than a prop here.
 *
 * Anything with no Simple Icons mark falls back to a lucide glyph — there is no
 * Microsoft SQL Server icon, none for the Visual Basic family, and none for
 * plain file formats. Stated as a rule rather than a list so it does not need
 * updating every time an entry is added.
 * Pascal uses the Lazarus mark — that's the Free Pascal IDE the work was done in.
 */
export const SKILL_ICONS: Record<string, ComponentType<{ className?: string }>> =
  {
    // Front End
    JavaScript: SiJavascript,
    jQuery: SiJquery,
    HTML: SiHtml5,
    CSS: SiCss,
    Bootstrap: SiBootstrap,
    "Tailwind CSS": SiTailwindcss,
    "Vue.js": SiVuedotjs,
    Vuetify: SiVuetify,
    React: SiReact,
    "Next.js": SiNextdotjs,
    Pascal: SiLazarus,

    // Back End
    "Node.js": SiNodedotjs,
    "Express.js": SiExpress,
    PHP: SiPhp,
    "Socket.io": SiSocketdotio,
    "Visual Basic": FileCode,
    VBA: FileCode,
    VBScript: FileCode,

    // Database
    MySQL: SiMysql,
    MSSQL: Database,
    Supabase: SiSupabase,
    CouchDB: SiApachecouchdb,

    // Dev Tools
    GitHub: SiGithub,
    GitLab: SiGitlab,
    NPM: SiNpm,
    Yarn: SiYarn,
    "Claude AI": SiClaude,
    "Z.AI": Sparkles,
    "Perplexity AI": SiPerplexity,

    /* Spellings project stacks use that skillGroups does not carry. CSV and PDF
       are in use now; the rest are kept ready, because a missing key renders
       the badge bare with no error. Both Pascal variants reuse the Lazarus
       mark, as "Pascal" above does; SQL follows MSSQL onto the database glyph;
       the file formats have no brand mark at all. */
    CSV: FileSpreadsheet,
    PDF: FileText,
    "Lazarus Pascal": SiLazarus,
    "Free Pascal": SiLazarus,
    TypeScript: SiTypescript,
    SQL: Database,
  };
