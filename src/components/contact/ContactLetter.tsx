"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { JapaneseSeal } from "@/components/ui/JapaneseSeal";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface ContactLetterProps {
  onFold: () => void;
  reduced: boolean;
}

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent" }
  | { kind: "unconfigured"; message: string }
  | { kind: "error"; message: string; fieldErrors?: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Unfolded Japanese correspondence sheet containing direct clickable links
 * (Email, GitHub, LinkedIn) plus a validated dispatch form preserving the
 * existing /api/contact integration.
 */
export function ContactLetter({ onFold, reduced }: ContactLetterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const [sweepKey, setSweepKey] = useState(0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fieldErrors: Record<string, string> = {};

    if (name.trim().length < 2) fieldErrors.name = "Please enter your name.";
    if (!EMAIL_RE.test(email.trim()))
      fieldErrors.email = "Please enter a valid email address.";
    if (message.trim().length < 10)
      fieldErrors.message = "Please share at least 10 characters.";

    if (Object.keys(fieldErrors).length > 0) {
      setStatus({
        kind: "error",
        message: "Please review the highlighted fields above.",
        fieldErrors,
      });
      return;
    }

    setSweepKey((k) => k + 1);
    setStatus({ kind: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          company,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (res.ok && data.ok) {
        setStatus({ kind: "sent" });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (res.status === 503 && data.configured === false) {
        setStatus({
          kind: "unconfigured",
          message:
            data.error ??
            "Direct email is ready above — mail transport env keys are not set yet.",
        });
        return;
      }

      setStatus({
        kind: "error",
        message: data.error ?? "Could not send message. Please try again.",
        fieldErrors: data.fieldErrors,
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error while sending correspondence. Please retry.",
      });
    }
  };

  const fieldErrors = status.kind === "error" ? status.fieldErrors : undefined;

  return (
    <motion.div
      initial={
        reduced
          ? { opacity: 1 }
          : { clipPath: "inset(0 0 100% 0)", opacity: 0.72, scaleY: 0.94 }
      }
      animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1, scaleY: 1 }}
      exit={
        reduced
          ? { opacity: 0 }
          : {
              clipPath: "inset(0 0 100% 0)",
              opacity: 0.4,
              scaleY: 0.96,
              transition: { duration: 0.28, ease: KAGE_EASE.framerEditorial },
            }
      }
      transition={{ duration: reduced ? 0.16 : 0.54, ease: KAGE_EASE.framerEditorial }}
      className="relative origin-top overflow-hidden border-[2.5px] border-[#211C26] bg-[#F7F0E8] shadow-[10px_10px_0_#211C26]"
    >
      {/* Subtle washi paper surface glaze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.2]"
        style={{
          backgroundImage: "url('/images/textures/paper-grain.webp')",
          backgroundSize: "240px 240px",
        }}
      />

      {/* Letter Header Bar with Fold Control */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b-[2px] border-[#211C26] bg-[#211C26] px-5 py-3.5 text-[#F7F0E8] sm:px-7">
        <span className="truncate type-meta text-[#E8A0B5]">
          CORRESPONDENCE {"//"} UNSEALED
        </span>
        <button
          type="button"
          onClick={onFold}
          className="shrink-0 whitespace-nowrap border border-[#F7F0E8]/45 px-3 py-1.5 type-meta-micro text-[#F7F0E8] transition-colors hover:border-[#7654A8] hover:bg-[#7654A8]"
        >
          FOLD LETTER
        </button>
      </div>

      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        {/* Recipient Header & Animated Stamped Seal */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: KAGE_EASE.framerEditorial }}
          className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#211C26]/22 pb-5"
        >
          <div>
            <p className="type-meta-micro text-[#5B3D86]">
              TO {"//"} {PORTFOLIO.fullName.toUpperCase()} (KAGE)
            </p>
            <p className="mt-1.5 type-editorial-quote text-[#211C26]">
              Direct contact channels are now open below.
            </p>
          </div>
          <motion.div
            initial={reduced ? undefined : { scale: 1.45, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.16, ease: KAGE_EASE.framerEditorial }}
          >
            <JapaneseSeal kanji="影" size="md" variant="vermilion" />
          </motion.div>
        </motion.div>

        {/* Staggered Email / GitHub / LinkedIn Links */}
        <div className="mb-8">
          <p className="mb-3 type-meta text-[#5B3D86]">
            DIRECT CHANNELS {"//"} CLICK TO CONNECT
          </p>
          <ContactLinks stagger={!reduced} />
        </div>

        {/* Dispatch Form */}
        <motion.form
          key={`form-sweep-${sweepKey}`}
          onSubmit={handleSubmit}
          noValidate
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: KAGE_EASE.framerEditorial }}
          className={cn(
            "relative space-y-6 overflow-hidden border-t border-[#211C26]/22 pt-7",
            sweepKey > 0 && !reduced && "kage-ink-sweep-active"
          )}
        >
          <p className="flex items-center gap-2 type-meta text-[#564959]">
            <span
              aria-hidden="true"
              className="inline-block h-[1.5px] w-5 bg-[#7654A8]"
            />
            <span>OR WRITE A MESSAGE DIRECTLY</span>
          </p>

          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block type-form-label text-[#211C26]"
              >
                NAME *
              </label>
              <div className="kage-field-wrap mt-2">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors?.name)}
                  className={cn(
                    "w-full border-b-[2px] bg-[#EFE5DB]/32 px-2.5 py-2.5 type-input text-[#211C26] placeholder:text-[#564959]/65 transition-colors focus:bg-[#EFE5DB]/55 focus:outline-none",
                    fieldErrors?.name ? "border-[#7654A8]" : "border-[#211C26]"
                  )}
                />
              </div>
              {fieldErrors?.name && (
                <p className="mt-1.5 type-data-inline font-semibold text-[#5B3D86]">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block type-form-label text-[#211C26]"
              >
                EMAIL *
              </label>
              <div className="kage-field-wrap mt-2">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  aria-invalid={Boolean(fieldErrors?.email)}
                  className={cn(
                    "w-full border-b-[2px] bg-[#EFE5DB]/32 px-2.5 py-2.5 type-input text-[#211C26] placeholder:text-[#564959]/65 transition-colors focus:bg-[#EFE5DB]/55 focus:outline-none",
                    fieldErrors?.email ? "border-[#7654A8]" : "border-[#211C26]"
                  )}
                />
              </div>
              {fieldErrors?.email && (
                <p className="mt-1.5 type-data-inline font-semibold text-[#5B3D86]">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block type-form-label text-[#211C26]"
            >
              MESSAGE *
            </label>
            <div className="kage-field-wrap mt-2">
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project, opportunity, or idea..."
                aria-invalid={Boolean(fieldErrors?.message)}
                className={cn(
                  "w-full resize-y border-b-[2px] bg-[#EFE5DB]/32 px-2.5 py-2.5 type-input leading-relaxed text-[#211C26] placeholder:text-[#564959]/65 transition-colors focus:bg-[#EFE5DB]/55 focus:outline-none",
                  fieldErrors?.message ? "border-[#7654A8]" : "border-[#211C26]"
                )}
              />
            </div>
            {fieldErrors?.message && (
              <p className="mt-1.5 type-data-inline font-semibold text-[#5B3D86]">
                {fieldErrors.message}
              </p>
            )}
          </div>

          <AnimatePresence mode="wait">
            {status.kind === "sent" && (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-3 border-[2px] border-[#211C26] bg-[#E8A0B5]/28 p-4 text-[#211C26] shadow-[4px_4px_0_#211C26]"
                role="status"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#5B3D86]"
                  aria-hidden="true"
                />
                <div>
                  <p className="type-meta">SEALED &amp; DISPATCHED</p>
                  <p className="mt-1 type-data-inline text-[#211C26]/88">
                    Thank you for writing. I will respond soon.
                  </p>
                </div>
              </motion.div>
            )}

            {status.kind === "unconfigured" && (
              <motion.div
                key="unconfigured"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-3 border-l-[3px] border-[#E8A0B5] bg-[#EFE5DB]/85 p-4 text-[#211C26]"
                role="status"
              >
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#5B3D86]"
                  aria-hidden="true"
                />
                <p className="type-data-inline text-[#564959]">
                  {status.message} You can also email{" "}
                  <a
                    href="mailto:tanishqkale91@gmail.com"
                    className="font-semibold text-[#5B3D86] underline underline-offset-2"
                  >
                    tanishqkale91@gmail.com
                  </a>{" "}
                  directly.
                </p>
              </motion.div>
            )}

            {status.kind === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-3 border-l-[3px] border-[#7654A8] bg-[#7654A8]/10 p-4 text-[#5B3D86]"
                role="alert"
              >
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#7654A8]"
                  aria-hidden="true"
                />
                <p className="type-data-inline font-semibold">{status.message}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="type-data-inline text-[#564959]">
              tanishqkale91@gmail.com
            </span>
            <button
              type="submit"
              disabled={status.kind === "submitting"}
              className="kage-btn kage-btn-primary h-[48px] px-7 type-button"
            >
              <span>
                {status.kind === "submitting" ? "DISPATCHING..." : "SEND MESSAGE"}
              </span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.form>
      </div>
    </motion.div>
  );
}
