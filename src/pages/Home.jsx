import myImage from "../assets/kiran.png";

function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >
      <div className="absolute top-24 left-[-4rem] w-80 h-80 rounded-full bg-haze/50 blur-3xl animate-float pointer-events-none"></div>
      <div className="absolute bottom-10 right-[-3rem] w-96 h-96 rounded-full bg-accent-soft/80 blur-3xl animate-float animation-delay-2000 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-mist-deep/60 blur-3xl animate-float animation-delay-4000 pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-12 flex flex-col-reverse md:flex-row items-center justify-between gap-14 w-full z-10">
        <div className="md:flex-1 text-center md:text-left flex flex-col items-center md:items-start animate-rise">
          <p className="text-accent font-semibold tracking-[0.16em] uppercase text-sm mb-4">
            Civil Engineer · Site Engineer
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold mb-6 text-ink leading-[1.1]">
            Hi, I'm{" "}
            <span className="block text-accent mt-1">Kiran Bhandari</span>
          </h1>

          <p className="text-lg md:text-xl mb-8 text-muted max-w-lg leading-relaxed">
            Building safer communities through construction supervision,
            geohazard mitigation, and sustainable infrastructure across Bagamati
            Province.
          </p>

          <div className="flex flex-wrap gap-2.5 mb-9 justify-center md:justify-start">
            {["NEC Reg. 80604", "Site Engineer", "Bagamati Province"].map(
              (item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-surface/90 border border-line text-muted"
                >
                  {item}
                </span>
              ),
            )}
          </div>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="btn-primary px-8 py-3.5 rounded-xl font-bold"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="btn-secondary px-8 py-3.5 rounded-xl font-bold"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="md:flex-1 w-full max-w-md relative group animate-rise">
          <div className="absolute -inset-3 rounded-[1.75rem] bg-linear-to-br from-accent-soft via-haze/40 to-transparent -rotate-2 transition-transform duration-500 group-hover:rotate-0"></div>
          <div className="relative overflow-hidden rounded-[1.5rem] border border-line soft-card">
            <img
              src={myImage}
              alt="Kiran Bhandari"
              className="w-full h-auto aspect-square object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
