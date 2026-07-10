import { contactInfo } from "../data/info";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-10 border-t border-ink-600">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-mist-500">
          © {year} {contactInfo.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>

        <div className="flex gap-5">
          <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-mist-500 hover:text-signal-400 transition-colors">
            <FaGithub size={18} />
          </a>
          <a href={contactInfo.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-mist-500 hover:text-signal-400 transition-colors">
            <FaLinkedin size={18} />
          </a>
          <a href={`mailto:${contactInfo.email}`} aria-label="Email" className="text-mist-500 hover:text-signal-400 transition-colors">
            <FaEnvelope size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};
