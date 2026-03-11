const STATS = [
  { label: "Robotics", sub: "PROBLEM SOLVED" },
  { label: "Automation", sub: "HIGH RELIABILITY" },
  { label: "CAD/CAE", sub: "PHYSICS CONCEPTS" },
  { label: "Impact", sub: "NON-LINEAR FEA" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-dark-bg pt-20">
      {/* Background radial gradient overlay similar to first image */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-dark-surface via-dark-bg to-dark-bg opacity-80" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(240,240,240,1) 1px, transparent 1px), linear-gradient(90deg, rgba(240,240,240,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 py-20 md:flex-row md:py-32">
        {/* Text content (Left side) */}
        <div className="flex-1 animate-fade-in-up">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Problem Solving Robotics & Automation
          </p>
          <h1 className="mb-6 text-4xl font-extrabold uppercase leading-tight tracking-tight text-text-primary md:text-6xl">
            Engineering Answers for
            <br />
            Industrial & Defense Issues
          </h1>
          <p className="mb-10 max-w-md text-lg leading-relaxed text-text-secondary md:text-xl">
            We provide mission-critical robotics and automation solutions through advanced CAD, Crash & Impact dynamics, and biomechanical principles.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-sm border border-accent bg-accent/90 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-dark-bg shadow-lg shadow-accent/20 transition-all duration-300 hover:bg-accent hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
            >
              Start Project
            </a>
            <a
              href="#methodology"
              className="inline-flex items-center gap-2 rounded-sm border border-text-secondary/50 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-text-primary transition-all duration-300 hover:border-text-primary/70 hover:bg-white/5 hover:-translate-y-0.5"
            >
              Our Methodology
            </a>
          </div>
        </div>

        {/* Hero Image (Right side like Image 1) */}
        <div className="relative flex flex-1 items-center justify-center">
          <div className="relative h-[340px] w-full max-w-lg overflow-hidden rounded-md border border-border/50 bg-dark-surface/40 backdrop-blur-sm md:h-[480px]">
            {/* Shimmer */}
            <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.03] to-transparent bg-[length:200%_100%]" />
            <div className="flex h-full flex-col items-center justify-center gap-4 text-text-secondary/50">
              <svg className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
              </svg>
              <span className="text-sm font-medium uppercase tracking-widest text-text-secondary/50">
                Satellite / Robotics Concept
              </span>
            </div>
            {/* Tech grid overlay styling */}
            <div className="absolute right-0 top-0 h-32 w-32 border-b border-l border-white/10" />
            <div className="absolute bottom-0 left-0 h-32 w-32 border-t border-r border-white/10" />
          </div>
        </div>
      </div>

      {/* Stats overlay at bottom similar to the original visual structure */}
      <div className="relative z-10 w-full border-t border-border bg-dark-bg/40 px-6 py-8 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-border/50">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center justify-center text-center">
                <span className="mb-1 text-sm font-bold uppercase tracking-wider text-text-primary">
                  {stat.label}
                </span>
                <span className="text-xs uppercase tracking-widest text-accent">
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
