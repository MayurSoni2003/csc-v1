export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-dark-bg pt-20">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-surface/80 to-dark-bg" />

      {/* Decorative grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 py-20 md:flex-row md:py-32">
        {/* Text content */}
        <div className="flex-1 animate-fade-in-up">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Engineering Excellence
          </p>
          <h1 className="mb-6 text-4xl font-extrabold uppercase leading-tight tracking-tight text-text-primary md:text-6xl">
            Aerospace
            <br />
            Engineering
          </h1>
          <p className="mb-10 max-w-md text-lg leading-relaxed text-text-secondary md:text-xl">
            From Atmosphere to Orbit:
            <br />
            Validated Designs
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
            >
              Before vs After
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border-2 border-text-secondary/30 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-text-primary transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
            >
              Upload CAD for Audit
            </a>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="relative flex flex-1 items-center justify-center" style={{ animationDelay: "0.2s" }}>
          <div className="relative h-[340px] w-full max-w-md overflow-hidden rounded-2xl border border-border bg-dark-surface/60 backdrop-blur-sm md:h-[440px]">
            {/* Placeholder shimmer */}
            <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.03] to-transparent bg-[length:200%_100%]" />

            {/* Placeholder content */}
            <div className="flex h-full flex-col items-center justify-center gap-4 text-text-secondary/40">
              <svg
                className="h-16 w-16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                />
              </svg>
              <span className="text-xs font-medium uppercase tracking-widest">
                Robotic Arm / Satellite Image
              </span>
            </div>
          </div>

          {/* Decorative accent circle */}
          <div className="absolute -right-8 -bottom-8 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-dark-bg to-transparent" />
    </section>
  );
}
