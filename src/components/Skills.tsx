import { skillGroups } from "../data/skills";

export const Skills = () => {
  return (
    <section id="skills" className="px-6 py-20 border-t border-ink-600">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">Skills</span>
        <h2 className="font-display text-3xl text-mist-100 font-semibold mt-3 mb-12">
          What I work with, grouped by discipline
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <h3 className="font-mono text-xs uppercase tracking-wider text-signal-400 mb-3">
                {group.label}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-mist-300 text-sm border-b border-ink-700 pb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
