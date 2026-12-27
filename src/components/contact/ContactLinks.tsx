"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubMark, LinkedInMark } from "@/components/ui/BrandIcons";
import { SOCIAL_LINKS } from "@/data/social-links";
import { KAGE_EASE } from "@/lib/motion-config";

interface ContactLinksProps {
  compact?: boolean;
  stagger?: boolean;
}

export function ContactLinks({ compact = false, stagger = true }: ContactLinksProps) {
  return (
    <ul className="divide-y divide-[#171512]/20 border-y-[2px] border-[#171512]">
      {SOCIAL_LINKS.map((item, idx) => {
        const Icon =
          item.platform === "github"
            ? GitHubMark
            : item.platform === "linkedin"
              ? LinkedInMark
              : Mail;
        const isEmail = item.platform === "email";
        const href = item.url ?? "#contact";

        return (
          <motion.li
            key={item.platform}
            initial={stagger ? { opacity: 0, y: 12 } : undefined}
            animate={stagger ? { opacity: 1, y: 0 } : undefined}
            transition={
              stagger
                ? {
                    duration: 0.42,
                    delay: 0.16 + idx * 0.08,
                    ease: KAGE_EASE.framerEditorial,
                  }
                : undefined
            }
          >
            <a
              href={href}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noopener noreferrer"}
              className="group flex items-center justify-between gap-4 px-3 py-4 transition-colors duration-200 hover:bg-[#171512] hover:text-[#F2E8D5]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border-[1.5px] border-[#171512]/30 bg-[#E6DAC4]/80 text-[#C8322B] transition-colors group-hover:border-[#C8322B] group-hover:bg-[#C8322B] group-hover:text-[#F2E8D5]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-2xl leading-none tracking-[0.05em]">
                    {item.label}
                  </p>
                  {!compact && (
                    <p className="mt-1 truncate font-mono text-[10px] font-bold tracking-[0.06em] text-[#524B42] transition-colors group-hover:text-[#E6DAC4]">
                      {item.handle}
                    </p>
                  )}
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.li>
        );
      })}
    </ul>
  );
}
