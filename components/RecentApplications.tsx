import Image from "next/image";

const IMPACTS = [
  {
    title: "Defense Infrastructure",
    description: "Validating structural integrity against crash scenarios.",
    tag: "LEARN MORE",
    image: "/images/cfd.png"
  },
  {
    title: "Industrial Automation",
    description: "Custom end-effectors to solve throughput issues.",
    tag: "LEARN MORE",
    image: "/images/vibe.png"
  },
  {
    title: "Mechanical Specs",
    description: "Flexure joints for next-generation robotic development.",
    tag: "LEARN MORE",
    image: "/images/thermal.png"
  },
];

export default function RecentApplications() {
  return (
    <div className="w-full">
      {/* Section heading matching Image 1 */}
      <h2 className="mb-8 flex items-center gap-3 text-lg font-semibold uppercase tracking-widest text-text-primary">
        <svg className="h-5 w-5 text-accent" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
        Engineering For Impact
      </h2>

      {/* Cards layout matching Image 1 */}
      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {IMPACTS.map((app) => (
          <div
            key={app.title}
            className="group relative flex w-full flex-col overflow-hidden rounded-md border border-border bg-dark-surface/50 transition-all duration-300 hover:border-accent"
          >
            {/* Image */}
            <div className="relative h-32 w-full overflow-hidden border-b border-border bg-dark-elevated">
              <Image
                src={app.image}
                alt={app.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Dark overlay bottom to match theme */}
            <div className="relative mt-auto bg-dark-surface px-4 py-4 pb-10 text-text-primary transition-colors group-hover:bg-dark-elevated min-h-[100px]">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider">{app.title}</h3>
              <p className="text-[10px] text-text-secondary line-clamp-2 group-hover:text-text-primary transition-colors">{app.description}</p>
              
              <div className="absolute bottom-0 right-0 border-t border-l border-accent bg-gradient-to-br from-accent to-accent/80 px-3 py-1.5 transition-all duration-300 hover:from-accent hover:to-accent hover:shadow-lg hover:shadow-accent/50 cursor-pointer group/btn">
                <span className="text-[8px] font-bold uppercase tracking-widest text-dark-bg flex items-center gap-1.5">
                  {app.tag}
                  <svg className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
