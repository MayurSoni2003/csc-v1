const STATS = [
  { label: "Robotics", sub: "PROBLEM SOLVED" },
  { label: "Automation", sub: "HIGH RELIABILITY" },
  { label: "CAD/CAE", sub: "PHYSICS CONCEPTS" },
  { label: "Impact", sub: "NON-LINEAR FEA" },
];

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col bg-dark-bg pt-32">
      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-dark-bg to-dark-bg" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 text-center">
        {/* Tag */}
        <div className="mb-8 flex items-center justify-center gap-2 rounded-full border border-blue-500/30 bg-blue-900/20 px-4 py-1.5 text-xs font-medium text-blue-400">
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 14.5c0-1.38-1.5-2.5-3-2.5s-3 1.12-3 2.5 1.5 2.5 3 2.5 3-1.12 3-2.5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.8 9.5a7 7 0 10-13.6 0M12 4v4" />
          </svg>
          Problem Solving Robotics & Automation
        </div>

        {/* Headlines */}
        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-text-primary md:text-7xl">
          Engineering Answers for
          <br />
          Industrial & Defense
          <br />
          Issues
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-text-secondary md:text-xl">
          We provide mission-critical robotics and automation solutions through
          advanced CAD, Crash & Impact dynamics, and biomechanical principles.
        </p>

        {/* CTAs */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/25"
          >
            Start Project
          </a>
          <a
            href="#methodology"
            className="rounded-lg bg-dark-surface px-8 py-3.5 font-semibold text-text-primary transition-all hover:bg-dark-elevated"
          >
            Our Methodology
          </a>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="relative z-10 w-full border-t border-border bg-dark-bg/50 px-6 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-4 md:divide-x md:divide-border/50">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center text-center md:px-4"
              >
                <span className="mb-1 text-lg font-bold text-text-primary">
                  {stat.label}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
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
