export default function CTABanner() {
  return (
    <section className="bg-dark-bg py-24 pb-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-8 py-16 text-center shadow-2xl shadow-blue-600/20 sm:px-16 sm:py-20">
          
          {/* Decorative watermark icon */}
          <div className="absolute -right-8 -bottom-16 text-white/5 md:-right-4 md:-bottom-24">
            <svg className="h-64 w-64 md:h-96 md:w-96" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
              Solve Your Technical Issues Today
            </h2>
            <p className="mb-10 text-base text-blue-100 md:text-lg">
              Our approach combines fundamental physics with advanced robotics to provide the correct steps for industrial automation.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:contact@thecorrectsteps.com"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 font-bold text-blue-600 transition-colors hover:bg-blue-50 sm:w-auto"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                contact@thecorrectsteps.com
              </a>
              <a
                href="#case-studies"
                className="flex w-full items-center justify-center rounded-lg border-2 border-white/20 px-8 py-3.5 font-bold text-white transition-colors hover:bg-white/10 hover:border-white/40 sm:w-auto"
              >
                Request Case Studies
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
