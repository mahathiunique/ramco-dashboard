import Header from "../components/Header";
import ramcoFooter from "../assets/ramcofooter.png";

export default function BingoPage() {
  return (
    <div className="dashboard-container">
      <Header />

      <h1 className="page-title">BinGO AUTOMATION</h1>

      <div className="page-box">
        Tableau Image Display Here
      </div>

      <div className="footer">
        <img src={ramcoFooter} width="180" />
      </div>
    </div>
  );
}
