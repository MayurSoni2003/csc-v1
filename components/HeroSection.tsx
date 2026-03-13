import Image from "next/image";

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
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Satellite robotics concept"
          fill
          priority
          className="object-cover brightness-110 contrast-110"
        />
        
        {/* Left → Right readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

        {/* Subtle vignette for cinematic effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6))]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 py-20 md:flex-row md:py-0 mb-2">
        {/* Text content (Left side) */}
        <div className="flex-1 animate-fade-in-up">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Problem Solving Robotics & Automation
          </p>
          <h1 className="mb-6 text-4xl font-extrabold uppercase leading-tight tracking-tight text-text-primary md:text-6xl">
            Engineering <br /> Answers for
            <br />
            Industrial & <br /> Defense Issues
          </h1>
          <p className="mb-2.5 max-w-md text-lg leading-relaxed md:text-xl text-text-primary">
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
