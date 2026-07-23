// src/pages/Research.jsx
import { useState } from "react";
import ResearchPopup from "./ResearchPopup";

const research = [
  {
    image: "/research/geohazards-1.jpeg",
    images: [
      "/research/geohazards-1.jpeg",
      "/research/geohazards-2.jpeg",
      "/research/geohazards-3.jpeg",
    ],
    imageAlt: "Geohazard mitigation research in Chaukidanda",
    title:
      "Mitigating Geohazards in Chaukidanda, Nepal: Addressing Floods and Landslides for Sustainable Development",
    description:
      "Ongoing research on landslide mitigation and the design of an 8 km road affected by landslides in Chaukidanda, Nepal. The work focuses on stability analysis and designing better road alignment, especially in damaged filling areas.",
    link: "#",
    tags: ["Geohazards", "Landslides", "Road Design", "Ongoing"],
    details: {
      journal: "Ongoing Research Work",
      year: "2024 – Present",
      highlights: [
        "Conducting research on landslide mitigation along an 8 km road corridor in Chaukidanda, Nepal",
        "Performing stability analysis of landslide-affected and damaged filling areas",
        "Designing improved road alignment for safer and more sustainable access",
        "Addressing floods and landslides as part of sustainable development goals",
        "Applying civil engineering principles to real-world geohazard challenges",
      ],
    },
  },
  {
    image: "/research/sisneri-1.jpeg",
    images: [
      "/research/sisneri-1.jpeg",
      "/research/sisneri-2.jpeg",
      "/research/sisneri-3.jpeg",
    ],
    imageAlt: "Sisneri Landslide Stabilization",
    title:
      "Landslide Stabilization over Sisneri Landslide, Solukhumbu, Nepal",
    description:
      "Final-year project completed with a team of four on landslide stabilization at Sisneri, Solukhumbu. Gained practical experience and proficiency in GeoStudio, ArcGIS, AutoCAD, Excel, Word, and PowerPoint.",
    link: "#",
    tags: ["Landslide", "GeoStudio", "ArcGIS", "Final Year"],
    details: {
      journal: "Final Year Academic Project",
      year: "2022",
      highlights: [
        "Completed landslide stabilization study as a team of four",
        "Applied GeoStudio for geotechnical and stability-related analysis",
        "Used ArcGIS and AutoCAD for mapping, drafting, and design support",
        "Documented findings using Excel, Word, and PowerPoint",
        "Built practical knowledge in geohazard assessment and mitigation planning",
      ],
    },
  },
  {
    image: "/research/base-isolation-1.jpeg",
    images: [
      "/research/base-isolation-1.jpeg",
      "/research/base-isolation-2.jpeg",
      "/research/base-isolation-3.jpeg",
    ],
    imageAlt: "Adjustable Base Isolation Pier System",
    title: "Adjustable Base Isolation Pier System",
    description:
      "Mini-project on the effects of earthquakes on building structures, developed and presented for National Earthquake Safety Day in Bhaktapur — emphasizing earthquake-resistant design and structural safety for the local community.",
    link: "#",
    tags: ["Earthquake", "Base Isolation", "Structural Safety"],
    details: {
      journal: "National Earthquake Safety Day — Mini Project",
      year: "Academic",
      highlights: [
        "Developed a mini-project on earthquake effects on building structures",
        "Presented findings during National Earthquake Safety Day in Bhaktapur",
        "Communicated the importance of earthquake-resistant design to the community",
        "Focused on structural safety concepts including base isolation principles",
      ],
    },
  },
];

function Research() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="research" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-haze/30 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl md:text-5xl mb-4 inline-block relative">
            Research Works
            <span className="absolute -bottom-2 left-[10%] w-[80%] h-1 bg-accent/70 rounded-full"></span>
          </h2>
          <p className="text-muted mt-6 max-w-2xl mx-auto text-lg">
            Research and academic work in geohazard mitigation, landslide
            stabilization, and earthquake-safe design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {research.map((item, idx) => (
            <div
              key={idx}
              className="group relative soft-card rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

              <div className="relative w-full h-52 bg-mist-deep overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted text-xs">
                    Add image in research array
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-ink group-hover:text-accent transition-colors mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed mb-4 flex-1 line-clamp-4">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {item.tags.map((tag) => (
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
                    onClick={() => setSelected(item)}
                    className="w-full inline-flex items-center justify-center gap-2 btn-primary px-5 py-2.5 rounded-xl font-bold text-sm"
                  >
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <ResearchPopup item={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

export default Research;
