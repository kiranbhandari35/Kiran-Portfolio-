import {
  FaDrawPolygon,
  FaDatabase,
  FaChartBar,
  FaTools,
  FaFileExcel,
  FaFileWord,
  FaFilePowerpoint,
  FaLanguage,
} from "react-icons/fa";
import { SiAutodesk } from "react-icons/si";

const skills = [
  { name: "AutoCAD Civil 3D", icon: <SiAutodesk className="text-[#0696D7]" /> },
  { name: "SAP2000", icon: <FaDrawPolygon className="text-[#E87722]" /> },
  { name: "ETABS", icon: <FaDrawPolygon className="text-[#0078D4]" /> },
  { name: "ArcGIS", icon: <FaTools className="text-[#00A9E6]" /> },
  { name: "GeoStudio", icon: <FaChartBar className="text-[#2E7D32]" /> },
  { name: "MS Word", icon: <FaFileWord className="text-[#2B579A]" /> },
  { name: "MS Excel", icon: <FaFileExcel className="text-[#217346]" /> },
  { name: "PowerPoint", icon: <FaFilePowerpoint className="text-[#D24726]" /> },
  { name: "GNSS & UAV Survey", icon: <FaDatabase className="text-[#4472C4]" /> },
  {
    name: "English / Nepali / Hindi",
    icon: <FaLanguage className="text-[#2f6b5a]" />,
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent-soft/50 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl md:text-5xl mb-4 inline-block relative">
            Technical Skills
            <span className="absolute -bottom-2 left-[10%] w-[80%] h-1 bg-accent/70 rounded-full"></span>
          </h2>
          <p className="text-muted mt-6 max-w-2xl mx-auto text-lg">
            Engineering software, surveying tools, and documentation skills from
            academic and professional practice.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-5">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="group flex items-center gap-3 px-5 py-3.5 soft-card rounded-xl transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="text-2xl group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <span className="font-semibold text-ink tracking-wide">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
