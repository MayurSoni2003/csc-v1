const FOOTER_LINKS = {
  Solutions: [
    "Custom Robotics",
    "Industrial Automation",
    "Crash & Impact Simulation",
    "FEM & CAD Modelling",
  ],
  Technologies: [
    "Biomechanics",
    "Flexure Joints",
    "Origami Micro-Robotics",
  ],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-gradient-to-b from-dark-bg to-dark-surface overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(216,154,74,0.05),transparent_60%)] pointer-events-none" />
      <div className="mx-auto max-w-7xl px-6 py-16 relative z-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#" className="mb-6 flex items-center gap-3 text-lg font-bold uppercase tracking-widest text-text-primary">
              <svg className="h-6 w-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
                 <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.5l-10-5v3.5l10 5 10-5v-3.5l-10 5zm0 5l-10-5v3.5l10 5 10-5v-3.5l-10 5z" />
              </svg>
              The Correct Steps
            </a>
            <p className="max-w-xs text-xs leading-relaxed text-text-secondary uppercase tracking-wide">
              Specialized in problem-solving robotics and automation for industrial and defense sectors.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-text-primary">
                {title}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs uppercase tracking-wider text-text-secondary transition-colors duration-200 hover:text-accent"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-border pt-8 sm:flex-row text-[10px] font-bold uppercase tracking-widest text-text-secondary">
          <p>© 2026 THE CORRECT STEPS. ALL RIGHTS RESERVED.</p>
          <a href="#" className="mt-4 flex items-center gap-1 transition-colors hover:text-accent sm:mt-0">
            THECORRECTSTEPS.COM
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
