"use client";

import { motion } from "framer-motion";
import { GitHubMark, LeetCodeMark } from "@/components/ui/BrandIcons";
import type { ActivityPlatform } from "@/lib/activity/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface ActivityBrandSealProps {
  platform: ActivityPlatform;
  className?: string;
}

/**
 * Traditional Japanese hanko seal integrating a minimal GitHub or LeetCode
 * emblem with restrained stamp-impact entrance animation.
 */
export function ActivityBrandSeal({
  platform,
  className,
}: ActivityBrandSealProps) {
  const reduced = useReducedMotion();
  const isGitHub = platform === "github";

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { scale: 1.4, rotate: -7, opacity: 0 }}
      whileInView={{ scale: 1, rotate: isGitHub ? -1.5 : 1.5, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.46, ease: KAGE_EASE.framerEditorial }}
      className={cn(
        "relative inline-flex h-12 w-12 shrink-0 items-center justify-center border-[2.5px] border-[#171512] shadow-[3px_3px_0_#171512]",
        isGitHub
          ? "bg-[#171512] text-[#F1E7D3] shadow-[3px_3px_0_#B8322A]"
          : "bg-[#B8322A] text-[#F1E7D3] shadow-[3px_3px_0_#171512]",
        className
      )}
      aria-hidden="true"
    >
      <span
        className={cn(
          "pointer-events-none absolute inset-[3px] border opacity-55",
          isGitHub ? "border-[#B99A60]" : "border-[#F1E7D3]"
        )}
      />
      {isGitHub ? (
        <GitHubMark className="h-5.5 w-5.5" />
      ) : (
        <LeetCodeMark className="h-5.5 w-5.5" />
      )}
    </motion.div>
  );
}
