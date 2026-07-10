import { useEffect, useState } from "react";
import { contactInfo } from "../data/info";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink-900/90 backdrop-blur border-b border-ink-600" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#hero" className="font-display font-semibold text-mist-100 tracking-tight">
          Shashi Verma
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-mist-300 hover:text-mist-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-5">
          <a
            href={contactInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-mist-500 hover:text-signal-400 transition-colors"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={contactInfo.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-mist-500 hover:text-signal-400 transition-colors"
          >
            <FaLinkedin size={18} />
          </a>
          <a href="#contact" className="btn-primary text-sm !py-2 !px-4">
            Let's talk
          </a>
        </div>

        <button
          className="md:hidden text-mist-100"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-ink-900 border-t border-ink-600 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-mist-300 hover:text-mist-100"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-5 pt-2">
            <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="text-mist-500">
              <FaGithub size={20} />
            </a>
            <a href={contactInfo.linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-mist-500">
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
