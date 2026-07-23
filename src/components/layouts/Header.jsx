import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "./Logo";

function Header() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.45 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const linkClass = (id) =>
    `relative text-sm font-semibold tracking-wide transition-colors duration-300 ${
      active === id ? "text-accent" : "text-muted hover:text-ink"
    } group`;

  const underlineClass = (id) =>
    `absolute -bottom-1 left-0 w-full h-[2px] bg-accent transform origin-left transition-transform duration-300 ${
      active === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
    }`;

  const scrollToHome = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
    setActive("home");
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-xl border-b border-line shadow-[0_8px_24px_rgba(28,43,38,0.06)] py-2.5"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6">
        <a
          href="/"
          onClick={scrollToHome}
          className="hover:opacity-90 transition-opacity"
        >
          <Logo />
        </a>

        <ul className="hidden md:flex gap-7 items-center">
          <li>
            <a href="/" onClick={scrollToHome} className={linkClass("home")}>
              Home
              <span className={underlineClass("home")}></span>
            </a>
          </li>
          <li>
            <a href="#about" className={linkClass("about")}>
              About
              <span className={underlineClass("about")}></span>
            </a>
          </li>
          <li>
            <a href="#research" className={linkClass("research")}>
              Research
              <span className={underlineClass("research")}></span>
            </a>
          </li>
          <li>
            <a href="#projects" className={linkClass("projects")}>
              Projects
              <span className={underlineClass("projects")}></span>
            </a>
          </li>
          <li>
            <a href="#skills" className={linkClass("skills")}>
              Skills
              <span className={underlineClass("skills")}></span>
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="px-5 py-2 rounded-xl bg-accent text-surface font-semibold hover:bg-accent-hover transition-colors duration-300 shadow-[0_6px_16px_rgba(47,107,90,0.2)]"
            >
              Contact Me
            </a>
          </li>
        </ul>

        <button
          className="md:hidden text-ink text-xl p-2 rounded-xl border border-line bg-surface focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-surface/98 backdrop-blur-xl overflow-hidden transition-all duration-500 ease-in-out border-b border-line ${
          menuOpen ? "max-h-96 opacity-100 py-6" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-5 text-center items-center">
          {[
            ["/", "home", "Home", scrollToHome],
            ["#about", "about", "About"],
            ["#research", "research", "Research"],
            ["#projects", "projects", "Projects"],
            ["#skills", "skills", "Skills"],
          ].map(([href, id, label, onClick]) => (
            <li key={id}>
              <a
                href={href}
                onClick={onClick || (() => setMenuOpen(false))}
                className={`text-lg font-medium ${
                  active === id ? "text-accent" : "text-muted"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-block px-6 py-2.5 rounded-xl bg-accent text-surface font-semibold mt-1"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
