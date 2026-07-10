import { contactInfo, stats } from "../data/info";
import { FaArrowRight, FaDownload } from "react-icons/fa";

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-16 px-6 overflow-hidden">
      {/* signature architecture-diagram motif, quiet and behind content */}
      <svg
        className="pointer-events-none absolute right-[-8%] top-1/2 -translate-y-1/2 w-[640px] max-w-none opacity-[0.16] hidden lg:block"
        viewBox="0 0 640 520"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#4C7CF0" strokeWidth="1.2">
          <rect x="40" y="40" width="140" height="64" rx="6" />
          <rect x="40" y="228" width="140" height="64" rx="6" />
          <rect x="40" y="416" width="140" height="64" rx="6" />
          <rect x="300" y="134" width="140" height="64" rx="6" />
          <rect x="300" y="322" width="140" height="64" rx="6" />
          <rect x="460" y="228" width="140" height="64" rx="6" />
          <path d="M180 72 H240 V166 H300" />
          <path d="M180 260 H370 V166" />
          <path d="M180 260 H370 V354 H300" />
          <path d="M180 448 H240 V354" />
          <path d="M440 166 H500 V260 H460" />
          <path d="M440 354 H500 V260" />
        </g>
        <g fill="#4C7CF0">
          <circle cx="40" cy="72" r="3" />
          <circle cx="40" cy="260" r="3" />
          <circle cx="40" cy="448" r="3" />
          <circle cx="600" cy="260" r="3" />
        </g>
      </svg>

      <div className="relative max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-500 opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint-500" />
          </span>
          <span className="eyebrow">Open to work — Remote / Hybrid / On-site</span>
        </div>

        <h1 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl text-mist-100 leading-[1.08] max-w-3xl">
          Frontend engineering for products that can't afford to break.
        </h1>

        <p className="mt-6 text-lg text-mist-300 max-w-xl">
          I'm {contactInfo.name}, a Senior Frontend Developer with 5+ years building
          production React.js and Next.js applications across Healthcare,
          Hiring Marketplace, and Automotive Technology — with a focus on Micro
          Frontend architecture, performance, and clean state management.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#contact" className="btn-primary">
            Start a conversation <FaArrowRight size={14} />
          </a>
          <a href={contactInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Download résumé <FaDownload size={14} />
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-3 max-w-lg gap-8 border-t border-ink-600 pt-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-2xl md:text-3xl text-mist-100 font-semibold">
                {stat.value}
              </dd>
              <p className="mt-1 text-xs text-mist-500 font-mono">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
