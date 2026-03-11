const SERVICES = [
  {
    title: "CFD & Aerodynamic Engineering",
    description: "Computational fluid dynamics for aircraft, spacecraft, and industrial flows.",
  },
  {
    title: "Lightweighting & Composites",
    description: "Advanced composite analysis and topology optimization for weight reduction.",
  },
  {
    title: "Thermal Analysis",
    description: "Heat transfer simulation for re-entry vehicles, electronics, and propulsion.",
  },
  {
    title: "Vibration & Analysis",
    description: "Modal, harmonic, and random vibration studies for structural integrity.",
  },
];

export default function ServiceCards() {
  return (
    <section id="services" className="relative bg-dark-bg py-24">
      {/* Section heading */}
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
          What We Do
        </p>
        <h2 className="mb-14 text-3xl font-bold uppercase tracking-tight text-text-primary md:text-4xl">
          Our Core Services
        </h2>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-dark-surface transition-all duration-300 hover:border-accent/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Image placeholder */}
              <div className="relative h-48 w-full overflow-hidden bg-dark-elevated">
                <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.02] to-transparent bg-[length:200%_100%]" />
                <div className="flex h-full items-center justify-center text-text-secondary/30">
                  <svg
                    className="h-10 w-10"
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
                </div>

                {/* Hover overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              {/* Text content */}
              <div className="p-5">
                <h3 className="mb-2 text-base font-bold uppercase tracking-wide text-text-primary">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {service.description}
                </p>
              </div>

              {/* Accent bottom bar on hover */}
              <div className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
