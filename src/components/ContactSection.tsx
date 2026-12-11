import { ArrowUpRight, Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { ENGINEER_PROFILE } from "../data/portfolioData";

// Replace with your EmailJS IDs (or import.meta.env.VITE_EMAILJS_*)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

type SubmitStatus = "idle" | "sending" | "sent" | "error";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("Software Engineering Role");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ENGINEER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(ENGINEER_PROFILE.phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              title: topic,
              name: senderName.trim() || "Anonymous Visitor",
              email: senderEmail.trim(),
              message: message.trim(),
              time: new Date().toLocaleString(),
            },
          }),
        },
      );

      if (!response.ok) {
        console.error("EmailJS API error:", response.status, response);
        const errorText = await response.text();
        console.error("EmailJS rejection reason:", errorText);
        throw new Error(errorText || "Failed to dispatch message");
        throw new Error("Failed to dispatch message");
      }

      setStatus("sent");
      setSenderName("");
      setSenderEmail("");
      setMessage("");
      window.setTimeout(() => setStatus("idle"), 4500);
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.08] bg-[#05070A] bg-engineering-grid pt-24 pb-12 sm:pt-28 lg:pt-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left 7 Columns: Closing Editorial Headline & Availability */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3 font-mono-tech text-xs text-[#858C93]">
              <span className="text-[#0FD759] tabular-nums">06</span>
              <span aria-hidden="true">/</span>
              <span>Open a connection</span>
            </div>

            <h2 className="font-display text-[clamp(2.35rem,5vw,4.35rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#E8ECEA]">
              Let&apos;s build something{" "}
              <span className="text-[#0FD759]">worth engineering.</span>
            </h2>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.7] text-[#858C93] sm:text-lg">
              Currently open to software engineering roles, intelligent systems
              collaborations, and ambitious technical builds where thoughtful
              architecture matters.
            </p>

            {/* Primary Contact Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${ENGINEER_PROFILE.email}`}
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#0FD759] px-6 py-3 text-sm font-semibold text-[#05070A] transition-colors hover:bg-[#32e674] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an email</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] items-center gap-2.5 border border-white/[0.14] bg-[#080E14] px-5 py-3 font-mono-tech text-xs text-[#E8ECEA] transition-colors hover:border-[#0FD759]/60 hover:text-[#0FD759] whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#0FD759]"
                      aria-hidden="true"
                    />
                    <span className="text-[#0FD759]">
                      Copied: {ENGINEER_PROFILE.email}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-3.5 w-3.5 text-[#858C93]"
                      aria-hidden="true"
                    />
                    <span>{ENGINEER_PROFILE.email}</span>
                  </>
                )}
              </button>
              {/* Phone */}
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[46px] items-center gap-2.5 border border-white/[0.14] bg-[#080E14] px-5 py-3 font-mono-tech text-xs text-[#E8ECEA] transition-colors hover:border-[#0FD759]/60 hover:text-[#0FD759] whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#0FD759]"
                      aria-hidden="true"
                    />
                    <span className="text-[#0FD759]">
                      Copied: {ENGINEER_PROFILE.phone}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-3.5 w-3.5 text-[#858C93]"
                      aria-hidden="true"
                    />
                    <span>{ENGINEER_PROFILE.phone}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Direct Channels & Direct Dispatcher */}
          <div className="lg:col-span-5 border border-white/[0.09] bg-[#080E14] p-6 sm:p-8">
            <span className="block font-mono-tech text-xs text-[#858C93]">
              Direct channels
            </span>

            <div className="mt-4 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              <a
                href={`mailto:${ENGINEER_PROFILE.email}`}
                className="flex min-h-[48px] items-center justify-between py-3.5 text-sm text-[#E8ECEA] transition-colors hover:text-[#0FD759]"
              >
                <span>Email</span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#858C93]">
                  {ENGINEER_PROFILE.email}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={ENGINEER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[48px] items-center justify-between py-3.5 text-sm text-[#E8ECEA] transition-colors hover:text-[#0FD759]"
              >
                <span>GitHub</span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#858C93]">
                  github.com/jachvictor
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={ENGINEER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[48px] items-center justify-between py-3.5 text-sm text-[#E8ECEA] transition-colors hover:text-[#0FD759]"
              >
                <span>LinkedIn</span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#858C93]">
                  in/chukwu-jachike
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  setComposerOpen((prev) => !prev);
                  if (status !== "idle") setStatus("idle");
                }}
                aria-expanded={composerOpen}
                className="text-xs font-mono-tech text-[#0FD759] hover:underline"
              >
                {composerOpen
                  ? "Hide direct message form"
                  : "Send a direct message without leaving"}
              </button>

              {composerOpen && (
                <form
                  onSubmit={handleSendMessage}
                  className="mt-4 space-y-3 border-t border-white/[0.08] pt-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-[11px] text-[#858C93]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Adaeze Okafor"
                      className="mt-1 w-full border border-white/[0.12] bg-[#05070A] px-3 py-2 text-sm text-[#E8ECEA] placeholder:text-[#858C93]/50 focus:border-[#0FD759] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-[11px] text-[#858C93]"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="adaeze@company.com"
                      className="mt-1 w-full border border-white/[0.12] bg-[#05070A] px-3 py-2 text-sm text-[#E8ECEA] placeholder:text-[#858C93]/50 focus:border-[#0FD759] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block font-mono-tech text-[11px] text-[#858C93]"
                    >
                      Context
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1 w-full border border-white/[0.12] bg-[#05070A] px-3 py-2 text-sm text-[#E8ECEA] focus:border-[#0FD759] focus:outline-none"
                    >
                      <option value="Software Engineering Role">
                        Software Engineering Role
                      </option>
                      <option value="Intelligent Systems / AI Build">
                        Intelligent Systems / AI Build
                      </option>
                      <option value="Technical Collaboration">
                        Technical Collaboration
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-[11px] text-[#858C93]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share what you are building or exploring..."
                      className="mt-1 w-full border border-white/[0.12] bg-[#05070A] px-3 py-2 text-sm text-[#E8ECEA] placeholder:text-[#858C93]/50 focus:border-[#0FD759] focus:outline-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="font-mono-tech text-[11px] text-red-400">
                      Delivery failed. Try again or click &ldquo;Send an
                      email&rdquo; directly.
                    </p>
                  )}

                  {status === "sent" && (
                    <p className="font-mono-tech text-[11px] text-[#0FD759]">
                      Message dispatched. I&apos;ll get back to you shortly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 bg-[#0FD759] px-4 py-2 text-xs font-semibold text-[#05070A] transition-colors hover:bg-[#32e674] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2
                          className="h-3.5 w-3.5 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Dispatching...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Dispatch message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#858C93] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-[#E8ECEA]">
              {ENGINEER_PROFILE.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Software &amp; Systems Engineering</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech tabular-nums">2026</span>
          </div>

          <a
            href="#top"
            className="font-mono-tech text-xs text-[#858C93] transition-colors hover:text-[#0FD759]"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
