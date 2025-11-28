import { useNavigate } from "react-router-dom";

export default function ProjectCard({ title, desc, img }) {
  const navigate = useNavigate();

  const goToPage = () => {
    navigate(`/${title.split(" ")[0].toLowerCase()}`);
  };

  return (
    <div className="card" onClick={goToPage} style={{ cursor: "pointer" }}>
      <img src={img} className="card-img" />
      <div className="card-title">{title}</div>
      <div className="card-desc">{desc}</div>
    </div>
  );
}
