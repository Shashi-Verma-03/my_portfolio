import { summary } from "../data/info";

const DOMAINS = ["Healthcare", "Hiring Marketplaces", "Automotive Technology (AutoTech)"];

export const About = () => {
  return (
    <section id="about" className="px-6 py-20 border-t border-ink-600">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <span className="eyebrow">About</span>
          <h2 className="font-display text-3xl text-mist-100 font-semibold mt-3">
            Built for teams shipping at scale
          </h2>
        </div>

        <div>
          <p className="text-mist-300 leading-relaxed">{summary}</p>

          <div className="mt-8">
            <p className="text-sm font-mono text-mist-500 mb-3">Domains I've shipped in</p>
            <div className="flex flex-wrap gap-2">
              {DOMAINS.map((domain) => (
                <span
                  key={domain}
                  className="text-sm text-mist-100 bg-ink-800 border border-ink-600 rounded-full px-4 py-1.5"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
