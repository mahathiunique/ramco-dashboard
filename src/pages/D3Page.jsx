import Header from "../components/Header";
import ramcoFooter from "../assets/ramcofooter.png";

export default function D3Page() {
  return (
    <div className="dashboard-container">
      <Header />

      <h1 className="page-title">D3.js VISUALIZATIONS</h1>

      <div className="page-box">
        <p><strong>GitHub:</strong> <a href="#">Open</a></p>
        <p><strong>Vercel:</strong> <a href="#">Open</a></p>
      </div>

      <div className="footer">
        <img src={ramcoFooter} width="180" />
      </div>
    </div>
  );
}
