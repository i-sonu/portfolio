import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/projects";

export function Footer() {
  return (
    <footer className="relative z-10 px-3 pb-3 sm:px-6 sm:pb-5">
      <div className="glass-strip mx-auto flex h-[68px] w-full max-w-[1200px] items-center justify-between rounded-full px-5 sm:h-[72px] sm:px-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-300/85 sm:text-[11px]">
          © {new Date().getFullYear()} · Adarsh H Pillai
          <span className="mx-2 text-bone-400/60">·</span>
          <span className="text-bone-200/85">CHENNAI · IN</span>
        </div>

        <div className="flex items-center gap-1.5">
          <FooterIcon
            href={SOCIAL_LINKS.linkedin}
            label="LinkedIn"
            icon={<Linkedin className="h-3.5 w-3.5" strokeWidth={1.8} />}
          />
          <FooterIcon
            href={SOCIAL_LINKS.github}
            label="GitHub"
            icon={<Github className="h-3.5 w-3.5" strokeWidth={1.8} />}
          />
          <FooterIcon
            href={SOCIAL_LINKS.email}
            label="Email"
            icon={<Mail className="h-3.5 w-3.5" strokeWidth={1.8} />}
          />
        </div>
      </div>
    </footer>
  );
}

function FooterIcon({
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
