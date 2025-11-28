import Header from "../components/Header";
import ramcoFooter from "../assets/ramcofooter.png";
import dcImg from "../assets/dc.png.jpeg";

export default function DCPage() {
  return (
    <div className="dashboard-container">
      <Header />

      <h1 className="page-title">DATA CENTRE OPTIMIZATION</h1>

      <div className="page-box">
        <img src={dcImg} style={{ width: "100%", borderRadius: "18px" }} />
      </div>

      <div className="footer">
        <img src={ramcoFooter} width="180" />
      </div>
    </div>
  );
}
