import { experienceList } from "../data/experience";

export const Experience = () => {
  return (
    <section id="experience" className="px-6 py-20 border-t border-ink-600">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">Experience</span>
        <h2 className="font-display text-3xl text-mist-100 font-semibold mt-3 mb-12">
          Where I've built
        </h2>

        <ol className="relative border-l border-ink-600 ml-2">
          {experienceList.map((job) => (
            <li key={job.id} className="mb-12 ml-8 last:mb-0">
              <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full bg-signal-500 ring-4 ring-ink-900" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl text-mist-100 font-semibold">
                  {job.role}
                </h3>
                <p className="font-mono text-xs text-mist-500">
                  {job.start} — {job.current ? "Present" : job.end}
                </p>
              </div>

              <p className="text-signal-400 text-sm mt-1">
                {job.company} · {job.location}
              </p>

              <ul className="mt-4 space-y-2">
                {job.points.map((point, i) => (
                  <li key={i} className="text-mist-300 text-sm leading-relaxed flex gap-3">
                    <span className="text-mist-700 mt-1.5 h-1 w-1 rounded-full bg-mist-700 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
