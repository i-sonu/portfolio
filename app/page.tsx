import { Nav } from "@/components/ui/nav";
import { Footer } from "@/components/ui/footer";
import { BackgroundOrbs } from "@/components/ui/background-orbs";
import { Showcase } from "@/components/ui/showcase";

export default function HomePage() {
  return (
    <>
      <BackgroundOrbs />
      <Nav />

      <main className="relative z-10 mx-auto flex max-w-[1200px] flex-col px-5 pt-24 sm:px-8 sm:pt-28">
        {/* HERO */}
        <section className="pb-6 pt-4 sm:pb-8 sm:pt-6">
          {/* Coordinate-style locator — robotics flavor */}
          <div className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-300/80 sm:text-[11px]">
            <span className="inline-block h-px w-8 bg-bone-300/30 sm:w-12" />
            <span>13.0827° N · 80.2707° E</span>
            <span className="text-bone-400/60">/</span>
            <span>VIT CHENNAI</span>
          </div>

          <h1 className="font-sans text-[2.6rem] font-semibold leading-[0.98] tracking-crunch text-bone-50 sm:text-[3.6rem] md:text-[4.5rem] lg:text-[5rem]">
            ADARSH H PILLAI
          </h1>

          <p className="mt-5 max-w-[640px] font-mono text-[0.78rem] uppercase tracking-[0.14em] text-bone-200/85 sm:text-[0.86rem]">
            <span className="text-bone-50">Building autonomous systems</span>
            <span className="mx-2 text-bone-400/70">·</span>
            VIT Chennai
            <span className="mx-2 text-bone-400/70">·</span>
            <span className="text-bone-50">Computer vision</span>
          </p>

          {/* Spec line — small data-sheet detail */}
          <div className="mt-6 grid max-w-[640px] grid-cols-2 gap-x-6 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone-300/75 sm:text-[11px]">
            <div className="flex items-center gap-2">
              <span className="text-bone-400/60">FIELD</span>
              <span className="text-bone-100/90">CSE · AI & Robotics</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-bone-400/60">YEAR</span>
              <span className="text-bone-100/90">B.Tech · 2nd</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-bone-400/60">FOCUS</span>
              <span className="text-bone-100/90">ROS2 · Perception</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-bone-400/60">STATUS</span>
              <span className="inline-flex items-center gap-1.5 text-bone-100/90">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#5ad59f] shadow-[0_0_10px_2px_rgba(90,213,159,0.55)]"
                />
                Open to internships
              </span>
            </div>
          </div>
        </section>

        {/* PROJECT SHOWCASE — the centerpiece */}
        <section className="relative pb-12 pt-4 sm:pb-16">
          {/* Tiny eyebrow label, not a giant "Featured Projects" header */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-300/80 sm:text-[11px]">
              <span className="inline-block h-px w-6 bg-bone-300/30" />
              <span>06 PROJECTS · DRAG OR TAP</span>
            </div>
            <div className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-bone-300/60 sm:block">
              ←  →  KEYS NAVIGATE
            </div>
          </div>

          <Showcase />
        </section>
      </main>

      <Footer />
    </>
  );
}
