const SERVICES = [
  {
    title: "Problem-Solving Robotics",
    description: "Developing custom robotic solutions designed specifically to solve operational bottlenecks and technical hurdles in complex environments.",
    icon: (
      <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 14.25h7.5M8.25 9.75h7.5M10.5 18.75h3M2.25 8.25v7.5M21.75 8.25v7.5M6 18.75V5.25A2.25 2.25 0 018.25 3h7.5A2.25 2.25 0 0118 5.25v13.5A2.25 2.25 0 0115.75 21h-7.5A2.25 2.25 0 016 18.75z" />
      </svg>
    ),
    items: ["Custom Kinematics", "Intelligent Actuation", "Operational Logic"]
  },
  {
    title: "Automation Solutions",
    description: "Physics-based automation systems that enhance productivity and safety for industrial and defense sectors.",
    icon: (
      <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
      </svg>
    ),
    items: ["System Integration", "Workflow Optimization", "Reliability Engineering"]
  },
  {
    title: "FEM & Structural Analysis",
    description: "Rigorous Finite Element Method application to ensure structural integrity under static and dynamic loading conditions.",
    icon: (
      <svg className="h-6 w-6 text-blue-500" fontVariant="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} fill="none">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
        {/* Placeholder pulse symbol as a simple replacement */}
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h4l2-6 4 12 3-6h5" />
      </svg>
    ),
    items: ["Linear/Non-linear Analysis", "Modal & Vibration", "Fatigue Life Prediction"]
  },
  {
    title: "Crash & Impact Simulation",
    description: "High-fidelity transient dynamic simulations for defense and industrial equipment survivability.",
    icon: (
      <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3.75m0 10.5V21" />
      </svg>
    ),
    items: ["Ballistic Simulation", "Energy Absorption", "Structural Deformation"]
  },
];

export default function ServiceCards() {
  return (
    <section id="solutions" className="bg-dark-bg py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
            Core Automation & Robotic Solutions
          </h2>
          <p className="text-lg text-text-secondary">
            Mastering complex industrial and defense issues with engineered precision.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="group flex flex-col rounded-2xl border border-border bg-dark-surface p-8 transition-all duration-300 hover:border-blue-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5"
            >
              {/* Icon */}
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-dark-bg border border-border">
                {service.icon}
              </div>

              {/* Text content */}
              <h3 className="mb-3 text-lg font-bold text-text-primary">
                {service.title}
              </h3>
              <p className="mb-8 flex-1 text-sm leading-relaxed text-text-secondary">
                {service.description}
              </p>

              {/* Feature list */}
              <ul className="space-y-3">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-xs font-semibold text-text-secondary">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
