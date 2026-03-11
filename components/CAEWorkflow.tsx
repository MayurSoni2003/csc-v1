const STEPS = [
  {
    number: "01",
    title: "Pre-Processing",
    items: ["End assessment (structural)", "Routine parametric mesh", "Root identification"],
  },
  {
    number: "02",
    title: "Simulation & Audit",
    items: ["UFE/CAD scan", "Full FEA / CFD & simulation audit"],
  },
  {
    number: "03",
    title: "Post-Processing",
    items: ["Results verification & systematic documentation"],
  },
  {
    number: "04",
    title: "Reporting",
    items: ["Comprehensive engineering reports", "Client handoff & review"],
  },
];

export default function CAEWorkflow() {
  return (
    <section className="relative bg-dark-bg py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
          Process
        </p>
        <h2 className="mb-14 text-3xl font-bold uppercase tracking-tight text-text-primary md:text-4xl">
          CAE Workflow
        </h2>

        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Timeline steps */}
          <div className="flex-1">
            <div className="relative space-y-10">
              {/* Vertical line */}
              <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-accent via-border to-transparent" />

              {STEPS.map((step, i) => (
                <div key={step.number} className="group relative flex gap-6 pl-2">
                  {/* Step number circle */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-dark-bg text-sm font-bold text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-dark-bg">
                    {step.number}
                  </div>

                  {/* Step content */}
                  <div className="pt-1.5">
                    <h3 className="mb-2 text-base font-bold uppercase tracking-wide text-text-primary">
                      {step.title}
                    </h3>
                    <ul className="space-y-1.5">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side image placeholder */}
          <div className="flex flex-1 items-center justify-center">
            <div className="relative h-[320px] w-full max-w-md overflow-hidden rounded-2xl border border-border bg-dark-surface/60">
              <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/[0.02] to-transparent bg-[length:200%_100%]" />
              <div className="flex h-full flex-col items-center justify-center gap-4 text-text-secondary/30">
                <svg
                  className="h-12 w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                  />
                </svg>
                <span className="text-xs font-medium uppercase tracking-widest">
                  Workflow Diagram
                </span>
              </div>

              {/* Decorative star */}
              <div className="absolute -right-6 -bottom-6 text-accent/20">
                <svg className="h-28 w-28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l1.09 6.91L20 10l-6.91 1.09L12 18l-1.09-6.91L4 10l6.91-1.09z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
