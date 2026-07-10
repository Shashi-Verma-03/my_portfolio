import { projectList } from "../data/projectList";

export const Projects = () => {
  return (
    <section id="projects" className="px-6 py-20 border-t border-ink-600">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">Selected Work</span>
        <h2 className="font-display text-3xl text-mist-100 font-semibold mt-3 mb-12">
          Projects with real business impact
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projectList.map((project) => (
            <article
              key={project.id}
              className="bg-ink-800 border border-ink-600 rounded-xl p-7 hover:border-signal-500/60 transition-colors"
            >
              <p className="font-mono text-xs text-mist-500 mb-2">{project.company}</p>
              <h3 className="font-display text-xl text-mist-100 font-semibold mb-3">
                {project.title}
              </h3>
              <p className="text-mist-300 text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <ul className="space-y-2 mb-5">
                {project.highlights.map((point, i) => (
                  <li key={i} className="text-mist-300 text-sm leading-relaxed flex gap-3">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-signal-400 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono text-signal-400 bg-signal-500/10 px-2.5 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
