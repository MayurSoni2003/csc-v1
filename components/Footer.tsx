const FOOTER_LINKS = {
  Services: ["CFD Analysis", "Lightweighting", "Thermal Simulation", "Vibration Testing"],
  Company: ["About Us", "Careers", "Case Studies", "Blog"],
  Resources: ["Simulation Hub", "Documentation", "Whitepapers", "Webinars"],
};

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-dark-surface">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <h3 className="mb-4 text-lg font-bold tracking-widest text-text-primary">
              THE CORRECT STEPS
            </h3>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-text-secondary">
              Precision aerospace engineering solutions — from concept to orbit-ready validated designs.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30"
            >
              Request a Robotics Consultation
            </a>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-primary">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-secondary transition-colors duration-200 hover:text-accent"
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
        <div className="mt-14 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-text-secondary">
              © {new Date().getFullYear()} The Correct Steps. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-xs text-text-secondary transition-colors duration-200 hover:text-text-primary"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
