const SERVICES = [
  {
    title: "Problem-Solving Robotics",
    description: "Developing custom robotic solutions designed specifically to solve operational bottlenecks and technical hurdles in complex environments.",
    items: ["Custom Kinematics", "Intelligent Actuation", "Operational Logic"]
  },
  {
    title: "Automation Solutions",
    description: "Physics-based automation systems that enhance productivity and safety for industrial and defense sectors.",
    items: ["System Integration", "Workflow Optimization", "Reliability Engineering"]
  },
  {
    title: "FEM & Structural Analysis",
    description: "Rigorous Finite Element Method application to ensure structural integrity under static and dynamic loading conditions.",
    items: ["Linear/Non-linear Analysis", "Modal & Vibration", "Fatigue Life Prediction"]
  },
  {
    title: "Crash & Impact Simulation",
    description: "High-fidelity transient dynamic simulations for defense and industrial equipment survivability.",
    items: ["Ballistic Simulation", "Energy Absorption", "Structural Deformation"]
  },
];

export default function ServiceCards() {
  return (
    <section id="solutions" className="bg-dark-bg py-24 pb-12">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Hidden internal heading just for semantic structure, design doesn't show one */}
        <h2 className="sr-only">Core Automation & Robotic Solutions</h2>

        {/* 4-column cards grid exactly resembling Image 1 */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="group flex flex-col items-center text-center"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Top Image Placeholder */}
              <div className="relative mb-6 block h-40 w-full overflow-hidden border border-border bg-dark-surface transition-all duration-300 group-hover:border-accent">
                <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.04] to-transparent bg-[length:200%_100%]" />
                <div className="flex h-full w-full items-center justify-center">
                  <svg className="h-10 w-10 text-border" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* Title & Description under image */}
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-text-primary transition-colors group-hover:text-accent">
                {service.title}
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-text-secondary">
                {service.description}
              </p>

              {/* Minimal feature list below */}
              <ul className="flex flex-col gap-1.5">
                {service.items.map((item) => (
                  <li key={item} className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary/70">
                    <span className="mr-1.5 inline-block h-1 w-1 rounded-full bg-accent relative -top-0.5"></span>
                    {item}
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
