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
 * (Email, GitHub, LinkedIn) plus a validated dispatch form.
 */
export function ContactLetter({ onFold, reduced }: ContactLetterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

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
        message: "Please review the fields marked below.",
        fieldErrors,
      });
      return;
    }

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
          : { clipPath: "inset(0 0 100% 0)", opacity: 0.7, scaleY: 0.94 }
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
      transition={{ duration: reduced ? 0.16 : 0.52, ease: KAGE_EASE.framerEditorial }}
      className="origin-top border-[2.5px] border-[#171512] bg-[#F2E8D5] shadow-[10px_10px_0_#171512]"
    >
      {/* Letter Header Bar with Fold Control */}
      <div className="flex items-center justify-between gap-3 border-b-[2px] border-[#171512] bg-[#171512] px-5 py-3.5 text-[#F2E8D5] sm:px-7">
        <span className="truncate type-meta text-[#B99A62]">
          CORRESPONDENCE {"//"} UNSEALED
        </span>
        <button
          type="button"
          onClick={onFold}
          className="shrink-0 whitespace-nowrap border border-[#F2E8D5]/45 px-3 py-1 type-meta-micro text-[#F2E8D5] transition-colors hover:border-[#C8322B] hover:bg-[#C8322B]"
        >
          FOLD LETTER
        </button>
      </div>

      <div className="p-6 sm:p-8 lg:p-10">
        {/* Recipient Header & Stamped Seal */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: KAGE_EASE.framerEditorial }}
          className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#171512]/22 pb-5"
        >
          <div>
            <p className="type-meta-micro text-[#524B42]">
              TO {"//"} {PORTFOLIO.fullName.toUpperCase()} (KAGE)
            </p>
            <p className="mt-1 font-body text-base font-medium text-[#171512]">
              Direct contact channels are now open below.
            </p>
          </div>
          <JapaneseSeal kanji="影" size="md" variant="vermilion" />
        </motion.div>

        {/* Functional Staggered Email / GitHub / LinkedIn Links */}
        <div className="mb-8">
          <p className="mb-3 type-meta text-[#8F2825]">
            DIRECT CHANNELS {"//"} CLICK TO CONNECT
          </p>
          <ContactLinks stagger={!reduced} />
        </div>

        {/* Optional Quick Dispatch Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28, ease: KAGE_EASE.framerEditorial }}
          className="space-y-5 border-t border-[#171512]/20 pt-7"
        >
          <p className="type-meta text-[#524B42]">
            OR WRITE A MESSAGE DIRECTLY
          </p>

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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block type-meta text-[#171512]"
              >
                NAME *
              </label>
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
                  "mt-2 w-full border-b-[2px] bg-transparent px-1 py-2.5 font-body text-sm text-[#171512] placeholder:text-[#524B42]/65 transition-colors focus:outline-none",
                  fieldErrors?.name
                    ? "border-[#C8322B]"
                    : "border-[#171512] focus:border-[#C8322B]"
                )}
              />
              {fieldErrors?.name && (
                <p className="mt-1.5 font-mono text-[10px] font-bold text-[#8F2825]">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block type-meta text-[#171512]"
              >
                EMAIL *
              </label>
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
                  "mt-2 w-full border-b-[2px] bg-transparent px-1 py-2.5 font-body text-sm text-[#171512] placeholder:text-[#524B42]/65 transition-colors focus:outline-none",
                  fieldErrors?.email
                    ? "border-[#C8322B]"
                    : "border-[#171512] focus:border-[#C8322B]"
                )}
              />
              {fieldErrors?.email && (
                <p className="mt-1.5 font-mono text-[10px] font-bold text-[#8F2825]">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block type-meta text-[#171512]"
            >
              MESSAGE *
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the project, opportunity, or idea..."
              aria-invalid={Boolean(fieldErrors?.message)}
              className={cn(
                "mt-2 w-full resize-y border-b-[2px] bg-transparent px-1 py-2.5 font-body text-sm leading-relaxed text-[#171512] placeholder:text-[#524B42]/65 transition-colors focus:outline-none",
                fieldErrors?.message
                  ? "border-[#C8322B]"
                  : "border-[#171512] focus:border-[#C8322B]"
              )}
            />
            {fieldErrors?.message && (
              <p className="mt-1.5 font-mono text-[10px] font-bold text-[#8F2825]">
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
                className="flex items-start gap-3 border-l-[3px] border-[#171512] bg-[#B99A62]/25 p-4 text-sm text-[#171512]"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="type-meta">SEALED &amp; DISPATCHED</p>
                  <p className="mt-1 text-sm text-[#524B42]">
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
                className="flex items-start gap-3 border-l-[3px] border-[#B99A62] bg-[#E6DAC4]/85 p-4 text-sm text-[#171512]"
                role="status"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#8F2825]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#524B42]">
                  {status.message} You can also email{" "}
                  <a
                    href="mailto:tanishqkale91@gmail.com"
                    className="font-bold text-[#8F2825] underline"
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
                className="flex items-start gap-3 border-l-[3px] border-[#C8322B] bg-[#C8322B]/10 p-4 text-sm text-[#8F2825]"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C8322B]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-bold">{status.message}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="type-meta-micro text-[#524B42]">
              EMAIL · tanishqkale91@gmail.com
            </span>
            <button
              type="submit"
              disabled={status.kind === "submitting"}
              className="kage-btn kage-btn-primary h-[48px] px-7 type-button text-[1.16rem]"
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
