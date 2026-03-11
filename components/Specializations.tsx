const TECH_STACK = [
  {
    title: "Biomechanics",
    icon: (
      <svg className="h-8 w-8 text-text-secondary group-hover:text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
      </svg>
    ),
  },
  {
    title: "Flexure Joints",
    icon: (
      <svg className="h-8 w-8 text-text-secondary group-hover:text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Advanced CAD",
    icon: (
      <svg className="h-8 w-8 text-text-secondary group-hover:text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
  },
  {
    title: "Micro Robotics",
    icon: (
      <svg className="h-8 w-8 text-text-secondary group-hover:text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 14.25h7.5M8.25 9.75h7.5M10.5 18.75h3M2.25 8.25v7.5M21.75 8.25v7.5M6 18.75V5.25A2.25 2.25 0 018.25 3h7.5A2.25 2.25 0 0118 5.25v13.5A2.25 2.25 0 0115.75 21h-7.5A2.25 2.25 0 016 18.75z" />
      </svg>
    ),
  },
];

export default function Specializations() {
  return (
    <div className="w-full">
      {/* Section heading matching Image 1 */}
      <h2 className="mb-10 flex items-center gap-3 text-lg font-semibold uppercase tracking-widest text-text-primary">
        <svg className="h-5 w-5 text-accent" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg> Tech Stack
      </h2>

      {/* Icon cluster based exactly on image 1 (connected nodes) */}
      <div className="relative flex flex-wrap items-center justify-between gap-y-12 pb-10">
        {/* Decorative connecting line behind nodes */}
        <div className="absolute top-10 left-0 right-0 hidden h-px bg-border sm:block"></div>

        {TECH_STACK.map((item, index) => (
          <div key={item.title} className="group relative z-10 flex w-1/2 flex-col items-center sm:w-1/4">
            {/* Hexagon icon container */}
            <div className="relative mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-border bg-dark-bg transition-colors group-hover:border-accent">
              {item.icon}
            </div>
            {/* Title */}
            <h3 className="text-center text-xs font-bold uppercase tracking-widest text-text-secondary transition-colors group-hover:text-text-primary">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
