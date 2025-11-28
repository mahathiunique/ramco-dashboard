import ProjectCard from "./ProjectCard";

import gisImg from "../assets/gis.webp";
import bingoImg from "../assets/binGO.jpg";
import figmaImg from "../assets/figma.png.webp";
import d3Img from "../assets/d3js.png.avif";
import reactImg from "../assets/react.png.jpg";
import dcImg from "../assets/dc.png.jpeg";

export default function DashboardGrid() {
  return (
    <div className="grid">
      <ProjectCard title="gis" desc="Geospatial mapping" img={gisImg} />
      <ProjectCard title="bingo" desc="Automation workflows" img={bingoImg} />
      <ProjectCard title="figma" desc="UI/UX design" img={figmaImg} />
      <ProjectCard title="d3" desc="Interactive charts" img={d3Img} />
      <ProjectCard title="react" desc="React projects" img={reactImg} />
      <ProjectCard title="data-centre" desc="Server optimization" img={dcImg} />
    </div>
  );
}
