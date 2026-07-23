function About() {
  const details = [
    {
      label: "Email",
      value: "kb2718201@gmail.com",
      href: "mailto:kb2718201@gmail.com",
    },
    {
      label: "Phone",
      value: "+977-9849473541",
      href: "tel:+9779849473541",
    },
    { label: "Education", value: "BE Civil Engineering · CGPA 3.54" },
    { label: "Position", value: "Site Engineer" },
    { label: "Membership", value: "NEC 80604 · Civil A" },
  ];

  return (
    <section
      id="about"
      className="relative py-28 px-6 overflow-hidden section-alt"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl md:text-5xl mb-4 inline-block relative">
            About Me
            <span className="absolute -bottom-2 left-[10%] w-[80%] h-1 bg-accent/70 rounded-full"></span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-5">
              Introduction
            </p>

            <h3 className="font-display text-3xl md:text-[2.15rem] font-semibold text-ink leading-[1.25] mb-8">
              Dedicated{" "}
              <span className="text-accent">Civil Engineer</span>
              <span className="block mt-2 text-ink font-normal text-[1.55rem] md:text-[1.75rem]">
                focused on sustainable development and quality construction.
              </span>
            </h3>

            <div className="text-muted text-base md:text-[1.05rem] leading-[1.8] max-w-xl text-justify [&_p+_p]:mt-3">
              <p>
                Hello! I am Kiran Bhandari, a highly motivated Civil Engineer
                with a strong academic and professional background. I am
                committed to applying engineering principles for sustainable
                development and stay interested in emerging theories and
                scientific advancements that can advance the field.
              </p>
              <p>
                I hold a Bachelor of Engineering in Civil Engineering from
                Khwopa Engineering College (Purbanchal University) with a CGPA
                of 3.54. As a Site Engineer under the Social Development
                Ministry, Bagamati Province, I supervise construction, conduct
                field surveys, and verify contractor works for community
                infrastructure projects.
              </p>
              <p>
                I am an active member of the Nepal Engineering Council and
                continue research on geohazard mitigation and landslide-affected
                road design in Chaukidanda, Nepal.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-10 text-accent font-semibold hover:text-accent-hover transition-colors group"
            >
              Let's work together
              <span className="group-hover:translate-x-1.5 transition-transform duration-300">
                →
              </span>
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-surface p-8 md:p-9 sticky top-28 shadow-[0_1px_2px_rgba(28,43,38,0.03),0_12px_28px_rgba(28,43,38,0.05)]">
              <div className="mb-8 pb-6 border-b border-line">
                <p className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-2">
                  Profile
                </p>
                <p className="font-display text-2xl font-semibold text-ink">
                  Kiran Bhandari
                </p>
                <p className="text-muted text-sm mt-1">
                  Site Engineer · Civil Engineer
                </p>
              </div>

              <dl className="space-y-5">
                {details.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5">
                      {item.label}
                    </dt>
                    <dd className="text-[15px] font-semibold text-ink leading-snug">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="hover:text-accent transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href="/kiran_cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold rounded-xl border border-accent/25 text-accent hover:bg-accent hover:text-surface transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
                View CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
