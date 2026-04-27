import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/projects";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav className="glass-strip mx-auto flex h-12 w-full max-w-[1200px] items-center justify-between rounded-full px-4 sm:h-14 sm:px-5">
        {/* Mark — coordinate-style */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-bone-100/85 transition hover:text-bone-50"
        >
          <span
            aria-hidden="true"
            className="inline-block h-[6px] w-[6px] rounded-full bg-deep-400 shadow-[0_0_12px_2px_rgba(13,68,102,0.55)]"
          />
          A.H.P
          <span className="text-bone-300/70">/</span>
          <span className="hidden text-bone-300/80 sm:inline">PORTFOLIO</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <SocialIcon
            href={SOCIAL_LINKS.linkedin}
            label="LinkedIn"
            icon={<Linkedin className="h-3.5 w-3.5" strokeWidth={1.8} />}
          />
          <SocialIcon
            href={SOCIAL_LINKS.github}
            label="GitHub"
            icon={<Github className="h-3.5 w-3.5" strokeWidth={1.8} />}
          />
          <SocialIcon
            href={SOCIAL_LINKS.email}
            label="Email"
            icon={<Mail className="h-3.5 w-3.5" strokeWidth={1.8} />}
          />
        </div>
      </nav>
    </header>
  );
}

function SocialIcon({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="glass-button inline-flex h-8 w-8 items-center justify-center rounded-full text-bone-100/90 hover:text-bone-50"
    >
      {icon}
    </Link>
  );
}
