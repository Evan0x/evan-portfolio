import { siteConfig } from "@/config/site";

export function LandingHero() {
  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-[#070b12] px-6 py-6 text-[#e9f1f7] sm:px-10 sm:py-9 lg:px-16">
      <div aria-hidden="true" className="landing-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[52%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[110px]" />

      <header className="relative z-10 flex items-center justify-between gap-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
        <span>NEO//CITY</span>
        <span className="text-right text-slate-400">Digital portfolio / 001</span>
      </header>

      <section className="relative z-10 flex flex-1 flex-col items-center justify-center py-20 text-center">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.38em] text-cyan-300 sm:text-sm">Welcome to the grid</p>
        <h1 className="text-[clamp(3.4rem,13vw,11rem)] font-black leading-[0.88] tracking-[-0.085em] text-white">
          <span>NEO</span><span className="text-cyan-300">{"//"}</span><span>CITY</span>
        </h1>
        <p className="mt-8 max-w-[32rem] text-base font-medium uppercase leading-relaxed tracking-[0.2em] text-slate-300 sm:text-lg">
          {siteConfig.tagline}
        </p>
        <div aria-hidden="true" className="mt-12 h-px w-24 bg-cyan-300/70" />
      </section>

      <footer className="relative z-10 flex flex-wrap items-end justify-between gap-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
        <span>Built for the next dimension</span>
        <span>System / initializing</span>
      </footer>
    </main>
  );
}
