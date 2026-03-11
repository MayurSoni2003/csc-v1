const IMPACTS = [
  {
    number: "01",
    title: "Defense Infrastructure",
    description: "Validating structural integrity against crash and ballistic impact scenarios using non-linear simulation.",
  },
  {
    number: "02",
    title: "Industrial Automation",
    description: "Custom end-effectors and kinematics designed to solve specific throughput issues in manufacturing.",
  },
  {
    number: "03",
    title: "Mechanical Specializations",
    description: "Utilizing flexure joints and origami technology as advanced tools for next-generation robotic development.",
  },
];

export default function RecentApplications() {
  return (
    <div className="flex flex-col justify-center lg:pl-10">
      <h2 className="mb-10 text-3xl font-bold tracking-tight text-text-primary">
        Engineering for Impact
      </h2>

      <div className="flex flex-col gap-8">
        {IMPACTS.map((impact) => (
          <div key={impact.number} className="flex gap-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-sm font-bold text-blue-500">
              {impact.number}
            </div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-text-primary">
                {impact.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary">
                {impact.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
