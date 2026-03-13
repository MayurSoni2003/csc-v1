import Image from "next/image";

const SERVICES = [
  {
    title: "Problem-Solving Robotics",
    description: "Developing custom robotic solutions designed specifically to solve operational bottlenecks and technical hurdles in complex environments.",
    items: ["Custom Kinematics", "Intelligent Actuation", "Operational Logic"],
    image: "/images/light.png"
  },
  {
    title: "Automation Solutions",
    description: "Physics-based automation systems that enhance productivity and safety for industrial and defense sectors.",
    items: ["System Integration", "Workflow Optimization", "Reliability Engineering"],
    image: "/images/vibe.png"
  },
  {
    title: "FEM & Structural Analysis",
    description: "Rigorous Finite Element Method application to ensure structural integrity under static and dynamic loading conditions.",
    items: ["Linear/Non-linear Analysis", "Modal & Vibration", "Fatigue Life Prediction"],
    image: "/images/cfd.png"
  },
  {
    title: "Crash & Impact Simulation",
    description: "High-fidelity transient dynamic simulations for defense and industrial equipment survivability.",
    items: ["Ballistic Simulation", "Energy Absorption", "Structural Deformation"],
    image: "/images/thermal.png"
  },
];

export default function ServiceCards() {
  return (
    <section id="solutions" className="relative bg-gradient-to-b from-dark-bg via-dark-bg to-dark-surface py-24 pb-12 overflow-hidden">
      {/* Subtle radial accent gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(216,154,74,0.08),transparent_70%)] pointer-events-none" />
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Visible section heading */}
        <h2 className="mb-12 text-center text-2xl font-bold uppercase tracking-wide text-text-primary md:text-3xl">Core Automation & Robotic Solutions</h2>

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
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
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
