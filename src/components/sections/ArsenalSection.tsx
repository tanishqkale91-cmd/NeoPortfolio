"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  LayoutTemplate,
  Palette,
  Route,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { JapaneseSeal } from "@/components/ui/JapaneseSeal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";
import type { SkillCategory } from "@/types/portfolio";

type ToolEntry = SkillCategory["tools"][number];

const TOOL_META: Record<
  string,
  { code: string; tier: "primary" | "secondary"; kanji: string }
> = {
  JavaScript: { code: "JS", tier: "primary", kanji: "動" },
  TypeScript: { code: "TS", tier: "primary", kanji: "型" },
  "C / C++": { code: "C++", tier: "secondary", kanji: "速" },
  Java: { code: "JV", tier: "primary", kanji: "堅" },
  Python: { code: "PY", tier: "primary", kanji: "智" },
  "Git & GitHub": { code: "GIT", tier: "primary", kanji: "履" },
  "VS Code": { code: "IDE", tier: "primary", kanji: "場" },
  "Graphic Design Suite": { code: "GFX", tier: "primary", kanji: "意" },
  Figma: { code: "FIG", tier: "secondary", kanji: "図" },
  React: { code: "RCT", tier: "primary", kanji: "組" },
  "Next.js": { code: "NXT", tier: "primary", kanji: "枠" },
  "Tailwind CSS": { code: "TW", tier: "primary", kanji: "飾" },
  "HTML5 & CSS3": { code: "WEB", tier: "secondary", kanji: "骨" },
  "GSAP & ScrollTrigger": { code: "GSP", tier: "secondary", kanji: "律" },
  "Framer Motion": { code: "FM", tier: "secondary", kanji: "舞" },
  "Node.js": { code: "NOD", tier: "primary", kanji: "軸" },
  "Express.js": { code: "EXP", tier: "secondary", kanji: "路" },
  "REST APIs": { code: "API", tier: "primary", kanji: "通" },
  "Next.js Route Handlers": { code: "RTH", tier: "primary", kanji: "端" },
  PostgreSQL: { code: "PG", tier: "secondary", kanji: "表" },
  MongoDB: { code: "MDB", tier: "secondary", kanji: "蔵" },
  "SQL Fundamentals": { code: "SQL", tier: "primary", kanji: "問" },
};

function ToolIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "JavaScript":
    case "TypeScript":
      return <Braces className={className} aria-hidden="true" />;
    case "C / C++":
      return <Cpu className={className} aria-hidden="true" />;
    case "Java":
    case "Python":
      return <Code2 className={className} aria-hidden="true" />;
    case "Git & GitHub":
      return <GitBranch className={className} aria-hidden="true" />;
    case "VS Code":
      return <Terminal className={className} aria-hidden="true" />;
    case "Graphic Design Suite":
      return <Palette className={className} aria-hidden="true" />;
    case "Figma":
      return <Layers className={className} aria-hidden="true" />;
    case "React":
    case "Next.js":
    case "HTML5 & CSS3":
      return <LayoutTemplate className={className} aria-hidden="true" />;
    case "Tailwind CSS":
      return <Sparkles className={className} aria-hidden="true" />;
    case "GSAP & ScrollTrigger":
    case "Framer Motion":
      return <Workflow className={className} aria-hidden="true" />;
    case "Node.js":
    case "Express.js":
      return <Server className={className} aria-hidden="true" />;
    case "REST APIs":
    case "Next.js Route Handlers":
      return <Route className={className} aria-hidden="true" />;
    case "PostgreSQL":
    case "MongoDB":
    case "SQL Fundamentals":
      return <Database className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}

const VERIFIED_STRIP = SKILL_CATEGORIES.flatMap((cat) =>
  cat.tools.filter((t) => t.confirmed).map((t) => ({ name: t.name, kanji: cat.kanji }))
);

function LanguagesShowcase({ category }: { category: SkillCategory }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: KAGE_EASE.framerEditorial }}
      className="relative overflow-hidden border-[2.5px] border-[#171512] bg-[#171512] text-[#F2E8D5] shadow-[10px_10px_0_#C8322B] lg:col-span-12"
    >
      {/* Subtle halftone wedge background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[44%] opacity-[0.09]"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "13px 13px",
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      />

      {/* Top archival band */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2E8D5]/16 px-6 py-4 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="border border-[#C8322B] bg-[#C8322B] px-2.5 py-1 type-meta-micro text-[#F2E8D5]">
            FEATURED DISCIPLINE
          </span>
          <span className="type-meta-micro text-[#B99A62] kage-tabular">
            {category.index} {"//"} {category.disciplineLabel}
          </span>
        </div>
        <span className="type-kanji-annotation text-[#E6DAC4]/72">
          言語・基礎
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(280px,30%)_1fr] lg:items-center lg:gap-10">
        {/* Left editorial descriptor */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className="font-display text-[4.5rem] leading-[0.8] text-[#B99A62]/36 kage-tabular"
              >
                {category.index}
              </span>
              <JapaneseSeal
                kanji={category.kanji}
                size="md"
                variant="vermilion"
                className="shadow-[3px_3px_0_#B99A62]"
              />
            </div>
            <h3 className="mt-5 font-display text-[clamp(2rem,3.1vw,2.75rem)] uppercase leading-[0.94] tracking-[-0.01em] text-[#F2E8D5]">
              {category.title}
            </h3>
            <p className="mt-3 type-body text-[#E6DAC4]/82">
              {category.summary}
            </p>
          </div>
          <p className="type-meta-micro text-[#B99A62]">
            {category.tools.filter((t) => t.confirmed).length} VERIFIED ·{" "}
            {category.tools.filter((t) => !t.confirmed).length} CONFIGURABLE
          </p>
        </div>

        {/* Right interactive specimen grid */}
        <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {category.tools.map((tool: ToolEntry, idx) => {
            const meta = TOOL_META[tool.name] ?? {
              code: String(idx + 1).padStart(2, "0"),
              tier: "primary",
              kanji: category.kanji,
            };
            return (
              <li
                key={`${category.id}-${tool.name}`}
                className={cn(
                  "group relative flex min-h-[164px] flex-col justify-between overflow-hidden border p-4 transition-[transform,border-color,background-color] duration-250 hover:-translate-y-1",
                  tool.confirmed
                    ? "border-[#F2E8D5]/22 bg-[#1F1C18] hover:border-[#C8322B] hover:bg-[#2A231E]"
                    : "border-dashed border-[#B99A62]/50 bg-[#1B1916] hover:border-[#B99A62]"
                )}
              >
                {/* Animated vermilion accent rule on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#C8322B] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center border border-[#F2E8D5]/22 bg-[#171512] text-[#B99A62] transition-[transform,background-color,color] duration-250 group-hover:scale-105 group-hover:border-[#C8322B] group-hover:bg-[#C8322B] group-hover:text-[#F2E8D5]">
                    <ToolIcon name={tool.name} className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-jp text-xl font-black leading-none text-[#F2E8D5]/26 transition-colors duration-250 group-hover:text-[#C8322B]">
                    {meta.kanji}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="type-meta-micro text-[#B99A62] kage-tabular">
                    {String(idx + 1).padStart(2, "0")} · {meta.code}
                  </p>
                  <p className="mt-1 font-display text-[1.45rem] uppercase leading-[0.98] tracking-[0.02em] text-[#F2E8D5]">
                    {tool.name}
                  </p>
                  <p className="mt-2 type-data-inline text-[#E6DAC4]/72 transition-[opacity,transform] duration-250 sm:opacity-75 sm:group-hover:translate-x-0.5 sm:group-hover:opacity-100">
                    {tool.confirmed ? tool.note : `Editable — ${tool.note}`}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.article>
  );
}

function ToolsLedger({
  category,
  singleView,
}: {
  category: SkillCategory;
  singleView: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay: 0.06, ease: KAGE_EASE.framerEditorial }}
      className={cn(
        "relative flex flex-col overflow-hidden border-[2px] border-[#171512] bg-[#F2E8D5] shadow-[8px_8px_0_#B99A62,8px_8px_0_2px_#171512]",
        singleView ? "lg:col-span-12" : "lg:col-span-5"
      )}
    >
      {/* Subtle corner halftone texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -right-2 h-40 w-40 opacity-[0.14]"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "12px 12px",
          maskImage: "radial-gradient(circle at 100% 100%, black, transparent 74%)",
          WebkitMaskImage:
            "radial-gradient(circle at 100% 100%, black, transparent 74%)",
        }}
      />

      <div className="relative z-10 border-b-[2px] border-[#171512] bg-[#E6DAC4]/72 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="type-meta-micro text-[#8F2825] kage-tabular">
              {category.index} {"//"} {category.disciplineLabel}
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.3rem)] uppercase leading-[0.95] text-[#171512]">
              {category.title}
            </h3>
          </div>
          <JapaneseSeal kanji={category.kanji} size="sm" variant="ink" />
        </div>
        <p className="mt-3 font-body text-[0.9rem] leading-relaxed text-[#524B42]">
          {category.summary}
        </p>
      </div>

      <ul
        className={cn(
          "relative z-10 flex-1 divide-y divide-[#171512]/18 px-3 py-2 sm:px-5",
          singleView && "grid grid-cols-1 gap-x-8 md:grid-cols-2 md:divide-y-0"
        )}
      >
        {category.tools.map((tool, index) => (
          <li
            key={`${category.id}-${tool.name}`}
            className={cn(
              "group relative flex items-center justify-between gap-4 px-3 py-4 transition-colors duration-200 hover:bg-[#171512] hover:text-[#F2E8D5]",
              singleView && "border-b border-[#171512]/18"
            )}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[3px] origin-bottom scale-y-0 bg-[#C8322B] transition-transform duration-200 group-hover:scale-y-100"
            />
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-[1.5px] border-[#171512]/35 bg-[#E6DAC4]/75 text-[#8F2825] transition-[transform,background-color,color,border-color] duration-200 group-hover:-rotate-3 group-hover:border-[#C8322B] group-hover:bg-[#C8322B] group-hover:text-[#F2E8D5]">
                <ToolIcon name={tool.name} className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="font-ui text-[0.98rem] font-bold uppercase leading-snug tracking-[0.04em]">
                  {tool.name}
                </p>
                <p
                  className={cn(
                    "mt-1 type-data-inline transition-colors",
                    tool.confirmed
                      ? "text-[#524B42] group-hover:text-[#E6DAC4]/85"
                      : "text-[#8F2825] group-hover:text-[#B99A62]"
                  )}
                >
                  {tool.confirmed ? tool.note : `Editable slot · ${tool.note}`}
                </p>
              </div>
            </div>
            <span className="type-meta-micro text-[#524B42] transition-colors group-hover:text-[#B99A62] kage-tabular">
              {String(index + 1).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

function FrameworksShowcase({
  category,
  singleView,
}: {
  category: SkillCategory;
  singleView: boolean;
}) {
  const primary = category.tools.filter(
    (t) => TOOL_META[t.name]?.tier === "primary"
  );
  const secondary = category.tools.filter(
    (t) => TOOL_META[t.name]?.tier !== "primary"
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay: 0.1, ease: KAGE_EASE.framerEditorial }}
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border-[2.5px] border-[#171512] bg-[#F2E8D5] p-6 shadow-[8px_8px_0_#171512] sm:p-7",
        singleView ? "lg:col-span-12" : "lg:col-span-7"
      )}
    >
      {/* Subtle architectural top bar */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-[2px] border-[#171512] pb-5">
        <div>
          <p className="type-meta-micro text-[#8F2825] kage-tabular">
            {category.index} {"//"} {category.disciplineLabel}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.35rem)] uppercase leading-[0.95] text-[#171512]">
            {category.title}
          </h3>
          <p className="mt-2 max-w-[54ch] font-body text-[0.9rem] leading-relaxed text-[#524B42]">
            {category.summary}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="kage-vertical-text hidden type-kanji-annotation text-[#524B42]/70 sm:inline-block">
            構築の技
          </span>
          <JapaneseSeal kanji={category.kanji} size="md" variant="vermilion" />
        </div>
      </div>

      {/* Primary Framework Specimens */}
      <div className="mt-6">
        <p className="mb-3 flex items-center gap-2 type-meta-micro text-[#8F2825]">
          <span className="inline-block h-[1.5px] w-5 bg-[#C8322B]" aria-hidden="true" />
          <span>PRIMARY INTERFACE STACK</span>
        </p>
        <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {primary.map((tool) => {
            const meta = TOOL_META[tool.name];
            return (
              <li
                key={tool.name}
                className="group relative flex flex-col justify-between border-[2px] border-[#171512] bg-[#E6DAC4]/72 p-4 shadow-[3px_3px_0_#171512] transition-[transform,box-shadow,background-color,border-color] duration-200 hover:-translate-y-1 hover:border-[#C8322B] hover:bg-[#F2E8D5] hover:shadow-[5px_5px_0_#C8322B]"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-[#171512] bg-[#F2E8D5] text-[#C8322B] transition-transform duration-200 group-hover:scale-105">
                    <ToolIcon name={tool.name} className="h-5 w-5" />
                  </span>
                  <span className="font-jp text-2xl font-black leading-none text-[#171512]/16 transition-colors group-hover:text-[#C8322B]/55">
                    {meta?.kanji}
                  </span>
                </div>
                <div className="mt-5">
                  <p className="font-display text-[1.48rem] uppercase leading-[0.96] text-[#171512]">
                    {tool.name}
                  </p>
                  <p className="mt-1.5 type-data-inline text-[#524B42]">
                    {tool.note}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Secondary Foundations & Motion */}
      <div className="mt-6 border-t border-[#171512]/22 pt-5">
        <p className="mb-3 type-meta-micro text-[#524B42]">
          FOUNDATIONS &amp; MOTION CHOREOGRAPHY
        </p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {secondary.map((tool) => (
            <li
              key={tool.name}
              className="group flex items-start gap-3 border border-[#171512]/30 bg-[#F2E8D5] px-3.5 py-3 transition-[border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#171512] hover:bg-[#E6DAC4]/65"
            >
              <ToolIcon
                name={tool.name}
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8F2825] transition-transform duration-200 group-hover:translate-x-0.5"
              />
              <div>
                <p className="font-ui text-[0.9rem] font-bold uppercase leading-snug tracking-[0.04em] text-[#171512]">
                  {tool.name}
                </p>
                <p className="mt-0.5 type-data-inline text-[0.78rem] text-[#524B42]">
                  {tool.note}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

function BackendBlueprint({ category }: { category: SkillCategory }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay: 0.08, ease: KAGE_EASE.framerEditorial }}
      className="relative overflow-hidden border-[2.5px] border-[#171512] bg-[#E6DAC4]/85 shadow-[8px_8px_0_#171512] lg:col-span-12"
    >
      {/* Subtle archival blueprint grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23,21,18,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,21,18,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(260px,28%)_1fr] lg:items-start lg:gap-10">
        {/* Header block */}
        <div className="flex flex-col gap-4 border-b border-[#171512]/22 pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
          <div className="flex items-center justify-between gap-3">
            <span className="type-meta-micro text-[#8F2825] kage-tabular">
              {category.index} {"//"} SYSTEMS &amp; DATA
            </span>
            <JapaneseSeal
              kanji={category.kanji}
              size="sm"
              variant="outline"
            />
          </div>
          <h3 className="font-display text-[clamp(1.8rem,2.6vw,2.45rem)] uppercase leading-[0.94] text-[#171512]">
            {category.title}
          </h3>
          <p className="font-body text-[0.9rem] leading-relaxed text-[#524B42]">
            {category.summary}
          </p>
          <p className="mt-1 type-meta-micro text-[#524B42]">
            {category.disciplineLabel}
          </p>
        </div>

        {/* Structured horizontal rack of backend & database technologies */}
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {category.tools.map((tool, idx) => {
            const meta = TOOL_META[tool.name];
            return (
              <li
                key={`${category.id}-${tool.name}`}
                className={cn(
                  "group relative flex flex-col justify-between border p-4 transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5",
                  tool.confirmed
                    ? "border-[1.5px] border-[#171512] bg-[#F2E8D5] hover:border-[#C8322B] hover:bg-[#171512] hover:text-[#F2E8D5]"
                    : "border-dashed border-[#8F2825]/60 bg-[#F2E8D5]/55 hover:border-[#8F2825] hover:bg-[#F2E8D5]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 items-center justify-center border transition-colors",
                      tool.confirmed
                        ? "border-[#171512]/25 bg-[#E6DAC4] text-[#8F2825] group-hover:border-[#C8322B] group-hover:bg-[#C8322B] group-hover:text-[#F2E8D5]"
                        : "border-[#8F2825]/35 bg-[#E6DAC4]/70 text-[#8F2825]"
                    )}
                  >
                    <ToolIcon name={tool.name} className="h-4 w-4" />
                  </span>
                  <span
                    className={cn(
                      "type-meta-micro kage-tabular transition-colors",
                      tool.confirmed
                        ? "text-[#524B42] group-hover:text-[#B99A62]"
                        : "text-[#8F2825]"
                    )}
                  >
                    {meta?.code ?? String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="flex items-center justify-between gap-2 font-ui text-[0.92rem] font-bold uppercase leading-snug tracking-[0.03em]">
                    <span>{tool.name}</span>
                    {tool.confirmed && (
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    )}
                  </p>
                  <p
                    className={cn(
                      "mt-1 type-data-inline text-[0.8rem] transition-colors",
                      tool.confirmed
                        ? "text-[#524B42] group-hover:text-[#E6DAC4]/82"
                        : "text-[#8F2825]"
                    )}
                  >
                    {tool.confirmed ? tool.note : `Editable — ${tool.note}`}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.article>
  );
}

export function ArsenalSection() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  const isSingleView = selectedId !== "all";

  return (
    <SectionWrapper
      id="arsenal"
      ariaLabel="Chapter 03 — The Arsenal"
      inkVariant="arsenal"
      className="bg-[#E6DAC4]/60 py-20 md:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Introduction */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <EditorialHeading
              chapterIndex="03"
              chapterName="THE ARSENAL · 武器庫"
              kanji="具"
              lines={["THE ARSENAL", "TOOLS OF THE TRADE."]}
              subtitle="An archival showcase of verified languages, tools, interface frameworks, and backend systems — presented with zero arbitrary percentages."
            />
          </div>
          <ParallaxLayer
            speed={14}
            className="hidden shrink-0 flex-col items-end pb-2 lg:flex"
          >
            <span className="type-kanji-annotation mb-1 text-[#8F2825]">
              道具の記録
            </span>
            <span
              aria-hidden="true"
              className="select-none font-display text-[7.6rem] leading-[0.78] tracking-[-0.02em] text-[#A89B87]/34 kage-tabular"
            >
              03
            </span>
          </ParallaxLayer>
        </div>

        <BrushStroke variant="divider" color="#C8322B" className="my-10 md:my-12" />
      </div>

      {/* Full-bleed Horizontal Verified Skills Strip */}
      <div
        aria-label="Verified technical stack summary"
        className="relative z-10 mb-12 overflow-hidden border-y-[2px] border-[#171512] bg-[#171512] py-3.5 text-[#F2E8D5]"
      >
        <div className="kage-armory-marquee items-center gap-8 pr-8">
          {[...VERIFIED_STRIP, ...VERIFIED_STRIP].map((item, idx) => (
            <span
              key={`${item.name}-${idx}`}
              className="inline-flex shrink-0 items-center gap-3"
            >
              <span className="font-jp text-sm font-black text-[#C8322B]">
                {item.kanji}
              </span>
              <span className="font-ui text-[0.82rem] font-bold uppercase leading-none tracking-[0.14em] text-[#F2E8D5]">
                {item.name}
              </span>
              <span
                aria-hidden="true"
                className="ml-5 h-1.5 w-1.5 rotate-45 bg-[#B99A62]"
              />
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical arsenal by category"
          className="mb-10 flex flex-nowrap gap-x-7 overflow-x-auto border-b border-[#171512]/25 pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible"
        >
          {[
            { id: "all", label: "ALL DISCIPLINES", kanji: "全" },
            ...SKILL_CATEGORIES.map((c) => ({
              id: c.id,
              label: c.title.toUpperCase(),
              kanji: c.kanji,
            })),
          ].map((tab) => {
            const active = selectedId === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(tab.id)}
                className={cn(
                  "relative flex shrink-0 items-center gap-2 whitespace-nowrap pb-3.5 font-ui text-[0.78rem] font-bold uppercase leading-none tracking-[0.12em] transition-colors",
                  active
                    ? "text-[#8F2825]"
                    : "text-[#524B42] hover:text-[#171512]"
                )}
              >
                <span className="font-jp text-sm font-black">{tab.kanji}</span>
                <span>{tab.label}</span>
                {active && (
                  <motion.span
                    layoutId="arsenalTabBar"
                    transition={{ duration: 0.3, ease: KAGE_EASE.framerEditorial }}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C8322B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Showcase Layout */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              if (category.id === "languages") {
                return (
                  <LanguagesShowcase key={category.id} category={category} />
                );
              }
              if (category.id === "tools") {
                return (
                  <ToolsLedger
                    key={category.id}
                    category={category}
                    singleView={isSingleView}
                  />
                );
              }
              if (category.id === "frameworks") {
                return (
                  <FrameworksShowcase
                    key={category.id}
                    category={category}
                    singleView={isSingleView}
                  />
                );
              }
              return <BackendBlueprint key={category.id} category={category} />;
            })}
          </AnimatePresence>
        </div>

        <p className="mt-8 flex flex-wrap items-center gap-2 type-meta-micro text-[#524B42]">
          <span className="inline-block h-2 w-2 border border-dashed border-[#8F2825]" aria-hidden="true" />
          <span>
            Dashed entries are configurable slots in{" "}
            <code className="border border-[#171512]/28 bg-[#F2E8D5] px-2 py-0.5 font-body text-[0.78rem] normal-case tracking-normal text-[#171512]">
              src/data/skills.ts
            </code>
          </span>
        </p>
      </div>
    </SectionWrapper>
  );
}
