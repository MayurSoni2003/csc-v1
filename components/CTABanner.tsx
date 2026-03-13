export default function CTABanner() {
  return (
    <section className="relative bg-gradient-to-r from-dark-bg via-dark-surface to-dark-bg pb-20 pt-10 overflow-hidden">
      {/* Accent glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(216,154,74,0.1),transparent_70%)] pointer-events-none" />
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Line separator styling from Image 1 workflow area */}
        <div className="mb-12 h-px w-full bg-border" />

        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <h2 className="mb-2 text-xl font-semibold uppercase tracking-widest text-text-primary">
              Solve Your Technical Issues
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-text-secondary">
              Our approach combines fundamental physics with advanced robotics to provide the correct steps for industrial automation.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="mailto:contact@thecorrectsteps.com"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-accent bg-accent/10 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-dark-bg"
              >
                Email Contact
              </a>
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center rounded-sm border border-border bg-dark-surface px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-text-primary transition-colors hover:border-text-primary/50"
              >
                Case Studies
              </a>
            </div>
          </div>
          
          <div className="relative h-48 w-full max-w-sm rounded border border-border bg-dark-surface/50 p-6 md:h-auto">
             <div className="flex h-full flex-col justify-center text-center items-center opacity-40">
                <svg className="h-10 w-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">Process Overview</span>
             </div>
          </div>
        </div>
        
        <div className="mt-16 h-px w-full bg-border" />
      </div>
    </section>
  );
}
