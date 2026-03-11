const IMPACTS = [
  {
    title: "Defense Infrastructure",
    description: "Validating structural integrity against crash scenarios.",
    tag: "LEARN MORE"
  },
  {
    title: "Industrial Automation",
    description: "Custom end-effectors to solve throughput issues.",
    tag: "LEARN MORE"
  },
  {
    title: "Mechanical Specs",
    description: "Flexure joints for next-generation robotic development.",
    tag: "LEARN MORE"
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
            {/* Image Placeholder */}
            <div className="relative h-32 w-full overflow-hidden border-b border-border bg-dark-elevated">
              <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.04] to-transparent bg-[length:200%_100%]" />
              <div className="flex h-full items-center justify-center text-border">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>

            {/* Dark overlay bottom to match theme */}
            <div className="relative mt-auto bg-dark-surface px-4 py-4 pb-10 text-text-primary transition-colors group-hover:bg-dark-elevated min-h-[100px]">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider">{app.title}</h3>
              <p className="text-[10px] text-text-secondary line-clamp-2">{app.description}</p>
              
              <div className="absolute bottom-0 right-0 border-t border-l border-border bg-accent px-3 py-1.5 transition-colors hover:bg-accent-hover cursor-pointer">
                <span className="text-[8px] font-bold uppercase tracking-wider text-dark-bg">{app.tag}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
