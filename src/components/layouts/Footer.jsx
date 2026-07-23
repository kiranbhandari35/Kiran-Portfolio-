import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import Logo from "./Logo";

function Footer() {
  return (
    <footer className="bg-ink text-mist-deep mt-10 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-accent/20 blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12 relative z-10">
        <div>
          <div className="mb-6">
            <Logo onDark />
          </div>
          <p className="text-mist-deep/80 leading-relaxed">
            Civil Engineer and Site Engineer dedicated to quality construction,
            geohazard mitigation, and sustainable community infrastructure
            across Bagamati Province.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-surface mb-6">Quick Links</h3>
          <ul className="space-y-3 font-medium text-mist-deep/80">
            {[
              ["/", "Home"],
              ["#about", "About"],
              ["#research", "Research"],
              ["#projects", "Projects"],
              ["#skills", "Skills"],
            ].map(([href, label]) => (
              <li key={label}>
                <a
                  href={href}
                  className="hover:text-accent-soft transition-colors flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-accent-soft transition-colors"></span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-surface mb-6">
            Connect with Me
          </h3>
          <div className="flex gap-4 mb-8">
            <a
              href="https://www.linkedin.com/in/kiran-bhandari-krb35/"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-mist-deep hover:text-accent-soft hover:border-accent/40 transition-all hover:-translate-y-1"
            >
              <FaLinkedin className="text-lg" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&to=kb2718201@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-mist-deep hover:text-accent-soft hover:border-accent/40 transition-all hover:-translate-y-1"
            >
              <FaEnvelope className="text-lg" />
            </a>
          </div>

          <div className="pt-6 border-t border-white/10">
            <p className="text-mist-deep/60 text-sm font-medium">
              &copy; {new Date().getFullYear()} Kiran Bhandari. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
