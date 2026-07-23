// src/pages/Projects.jsx
import { useState } from "react";
import ProjectPopup from "./ProjectPopup";

const projects = [
  {
    image: "/projects/hospital-1.jpeg",
    images: [
      "/projects/hospital-1.jpeg",
      "/projects/hospital-2.jpeg",
      "/projects/hospital-3.jpeg",
    ],
    imageAlt: "Bajrabarahi Hospital construction",
    name: "15-Bedded Primary Hospital Building — Bajrabarahi Hospital",
    description:
      "Site engineering support for the construction of the 15-bedded primary hospital building of Bajrabarahi Hospital in Godawori, Lalitpur, ensuring works aligned with design drawings, specifications, and technical standards.",
    link: "#",
    tags: ["Site Engineering", "Hospital", "Construction"],
    details: {
      organization: "Social Development Ministry, Bagamati Province",
      role: "Site Engineer",
      duration: "2023 – Present",
      highlights: [
        "Supervised daily construction activities for the 15-bedded primary hospital building",
        "Checked compliance with design drawings, specifications, and technical standards",
        "Supported field assessment and planning related to community health infrastructure",
        "Verified contractor bills and quantities against approved estimates and contracts",
      ],
      outcomes: [
        "Helped maintain quality and compliance on a critical public hospital project",
        "Strengthened practical experience in institutional building construction supervision",
      ],
    },
  },
  {
    image: "/projects/college-building-1.jpeg",
    images: [
      "/projects/college-building-1.jpeg",
      "/projects/college-building-2.jpeg",
      "/projects/college-building-3.jpeg",
    ],
    imageAlt: "Khwopa Secondary School college building",
    name: "College Building — Khwopa Secondary School, Bhaktapur",
    description:
      "Contributed as Site Engineer to the construction of the college building of Khwopa Secondary School in Bhaktapur, with focus on site supervision, standards compliance, and quantity verification.",
    link: "#",
    tags: ["Site Engineering", "Education", "Construction"],
    details: {
      organization: "Social Development Ministry, Bagamati Province",
      role: "Site Engineer",
      duration: "2023 – Present",
      highlights: [
        "Monitored construction progress for the college building project",
        "Conducted field visits and surveys for assessment and planning",
        "Ensured works followed approved drawings and technical standards",
        "Verified completed quantities and contractor documentation",
      ],
      outcomes: [
        "Supported delivery of educational infrastructure in Bhaktapur",
        "Applied site supervision practices across community building projects",
      ],
    },
  },
  {
    image: "/projects/site-engineer-1.jpeg",
    images: [
      "/projects/site-engineer-1.jpeg",
      "/projects/site-engineer-2.jpeg",
    ],
    imageAlt: "Site Engineer field work",
    name: "Site Engineer — Social Development Ministry, Bagamati Province",
    description:
      "Serving as Site Engineer at Public Construction Implementation Unit, Kavrepalanchok (Sept 2023 – Jul 2024) and Social Development Office, Lalitpur (Jul 2024 onwards), supervising construction and community infrastructure works.",
    link: "#",
    tags: ["Supervision", "Surveys", "Quantity Verification"],
    details: {
      organization:
        "Public Construction Implementation Unit, Kavrepalanchok & Social Development Office, Lalitpur",
      role: "Site Engineer",
      duration: "Sept 2023 – Present",
      highlights: [
        "Monitored and supervised daily construction activities for compliance with designs and specs",
        "Conducted field visits and surveys in remote areas for school buildings and community infrastructure",
        "Verified contractor bills and quantities against approved estimates and contract documents",
        "Supported planning and assessment of public construction works under Bagamati Province",
      ],
      outcomes: [
        "Delivered consistent site oversight across provincial development projects",
        "Improved coordination between field assessment, planning, and construction compliance",
      ],
    },
  },
  {
    image: "/projects/sisneri-1.jpeg",
    images: [
      "/projects/sisneri-1.jpeg",
      "/projects/sisneri-2.jpeg",
      "/projects/sisneri-3.jpeg",
    ],
    imageAlt: "Sisneri Landslide Stabilization project",
    name: "Landslide Stabilization — Sisneri Landslide, Solukhumbu",
    description:
      "Final-year project with a team of four on landslide stabilization at Sisneri, Solukhumbu, building proficiency in GeoStudio, ArcGIS, AutoCAD, and office documentation tools.",
    link: "#",
    tags: ["Landslide", "GeoStudio", "ArcGIS", "AutoCAD"],
    details: {
      organization: "Khwopa Engineering College — Final Year Project",
      role: "Team Member (Team of Four)",
      duration: "2022",
      highlights: [
        "Completed landslide stabilization work for Sisneri Landslide, Solukhumbu",
        "Gained practical knowledge through teamwork and field-oriented analysis",
        "Became proficient in GeoStudio, ArcGIS, and AutoCAD",
        "Used Excel, Word, and PowerPoint for analysis and reporting",
      ],
      outcomes: [
        "Delivered a complete final-year landslide stabilization project",
        "Built strong software and documentation skills for geotechnical work",
      ],
    },
  },
  {
    image: "/projects/uav-survey-1.jpeg",
    images: ["/projects/uav-survey-1.jpeg", "/projects/uav-survey-2.jpeg"],
    imageAlt: "SAP2000 and surveying training",
    name: "SAP2000, GNSS & UAV Survey Training",
    description:
      "Completed a 25-day SAP2000 training on structural analysis and building codes, plus a 2-day intensive program on GNSS surveying, UAV survey, and geospatial data processing.",
    link: "#",
    tags: ["SAP2000", "GNSS", "UAV", "Training"],
    details: {
      organization: "Professional Training Programs",
      role: "Trainee",
      duration: "Training",
      highlights: [
        "Completed 25-day SAP2000 training covering structural analysis and building codes",
        "Gained proficiency drafting and designing civil plans with AutoCAD",
        "Completed 2-day intensive GNSS surveying, UAV survey, and data processing training",
        "Gained hands-on experience in drone operations and geospatial mapping workflows",
        "Also completed public speaking and 150-hour Advance Office Package training",
      ],
      outcomes: [
        "Expanded structural analysis capability with SAP2000",
        "Added modern surveying and geospatial data skills for field and mapping work",
      ],
    },
  },
];

const INITIAL_COUNT = 3;

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);

  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" className="py-24 px-6 relative section-alt">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl md:text-5xl mb-4 inline-block relative">
            Projects
            <span className="absolute -bottom-2 left-[10%] w-[80%] h-1 bg-accent/70 rounded-full"></span>
          </h2>
          <p className="text-muted mt-6 max-w-2xl mx-auto text-lg">
            Professional site works, academic projects, and technical trainings
            in civil engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((project, idx) => (
            <div
              key={idx}
              className="group relative soft-card rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

              <div className="relative w-full h-48 bg-mist-deep overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted text-xs">
                    Add image in projects array
                  </div>
                )}
              </div>

              <div className="p-7 grow flex flex-col">
                <h3 className="text-lg font-bold mb-3 text-ink group-hover:text-accent transition-colors leading-snug">
                  {project.name}
                </h3>

                <p className="text-muted text-sm mb-5 grow leading-relaxed line-clamp-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-accent-soft text-accent rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-line">
                  <button
                    onClick={() => setSelected(project)}
                    className="w-full flex items-center justify-center gap-2 btn-primary py-2.5 rounded-xl font-bold text-sm"
                  >
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button
            onClick={() => {
              if (showAll) {
                window.scrollTo({
                  top: document.getElementById("projects").offsetTop - 80,
                  behavior: "smooth",
                });
              }
              setShowAll(!showAll);
            }}
            className="group flex items-center gap-3 px-8 py-3.5 rounded-xl border border-accent text-accent font-semibold hover:bg-accent hover:text-surface transition-all duration-300"
          >
            {showAll
              ? "See Less"
              : `See More (${projects.length - INITIAL_COUNT} more)`}
            <span
              className={`transition-transform duration-300 ${showAll ? "rotate-180" : "rotate-0"}`}
            >
              ↓
            </span>
          </button>
        </div>
      </div>

      {selected && (
        <ProjectPopup project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

export default Projects;
