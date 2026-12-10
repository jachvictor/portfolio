import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import avatar from "../assets/images/avatar.jpeg";
import { ENGINEER_PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Systems", href: "#systems" },
  { label: "Lab", href: "#lab" },
  { label: "Contact", href: "#contact" },
];

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sectionIds = ["about", "projects", "systems", "lab", "contact"];
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#05070A]/90 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 py-4 sm:px-8 lg:px-12">
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-2">
          <img src={avatar} alt="Avatar" className="h-10 w-10 rounded-full" />
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#E8ECEA] transition-colors hover:text-[#0FD759] whitespace-nowrap shrink-0"
          >
            {ENGINEER_PROFILE.name} (React)
          </a>
        </div>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "text-[#0FD759]"
                    : "text-[#858C93] hover:text-[#E8ECEA]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1px] bg-[#0FD759] transition-transform duration-200 origin-left ${
                    isActive ? "w-full scale-x-100" : "w-full scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#0FD759]/45 bg-[#0FD759]/10 px-4 py-2 text-xs font-medium text-[#0FD759] transition-colors duration-150 hover:bg-[#0FD759] hover:text-[#05070A] whitespace-nowrap shrink-0"
          >
            <span>Open connection</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-11 w-11 items-center justify-center border border-white/10 text-[#E8ECEA] transition-colors hover:border-[#0FD759]/50 hover:text-[#0FD759] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#05070A]/98 px-5 py-6 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center justify-between border-b border-white/[0.06] py-3 text-base font-medium text-[#E8ECEA] transition-colors hover:text-[#0FD759]"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#858C93]"
                  aria-hidden="true"
                />
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#0FD759] px-5 py-3 text-sm font-semibold text-[#05070A]"
            >
              <span>Open connection</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
