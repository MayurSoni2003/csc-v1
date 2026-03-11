const APPLICATIONS = [
  {
    title: "Thermal Analysis",
    subtitle: "Aerospace thermal analysis bridge",
    tag: "LATEST",
  },
  {
    title: "Vibration & Wind",
    subtitle: "CFD driven simulation above",
    tag: "LATEST",
  },
  {
    title: "Electron & MVH",
    subtitle: "Magnetic design analysis / combos",
    tag: "LEARN MORE",
  },
];

export default function RecentApplications() {
  return (
    <div>
      {/* Section heading */}
      <h2 className="mb-8 flex items-center gap-3 text-xl font-bold uppercase tracking-wide text-text-primary">
        <span className="text-accent">▶</span> Recent Applications
      </h2>

      {/* Cards */}
      <div className="flex flex-col gap-5">
        {APPLICATIONS.map((app) => (
          <div
            key={app.title}
            className="group overflow-hidden rounded-xl border border-border bg-dark-surface transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            {/* Image placeholder */}
            <div className="relative h-36 w-full overflow-hidden bg-dark-elevated">
              <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.02] to-transparent bg-[length:200%_100%]" />
              <div className="flex h-full items-center justify-center text-text-secondary/20">
                <svg
                  className="h-8 w-8"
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
            </div>

            {/* Text */}
            <div className="flex items-center justify-between p-4">
              <div>
                <h3 className="text-sm font-bold text-text-primary">{app.title}</h3>
                <p className="mt-1 text-xs text-text-secondary">{app.subtitle}</p>
              </div>
              <span className="rounded bg-accent/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                {app.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
