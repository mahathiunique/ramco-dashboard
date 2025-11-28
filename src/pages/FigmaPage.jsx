import Header from "../components/Header";
import ramcoFooter from "../assets/ramcofooter.png";
import figmaImg from "../assets/figma.png.webp";

export default function FigmaPage() {
  return (
    <div className="dashboard-container">
      <Header />

      <h1 className="page-title">FIGMA DESIGN SYSTEM</h1>

      <div className="page-box">
        <img src={figmaImg} style={{ width: "100%", borderRadius: "18px" }} />
      </div>

      <div className="footer">
        <img src={ramcoFooter} width="180" />
      </div>
    </div>
  );
}
