import Header from "../components/Header";
import DashboardGrid from "../components/DashboardGrid";
import ramcoFooter from "../assets/ramcofooter.png";

export default function Home() {
  return (
    <div className="dashboard-container">
      <Header />
      <DashboardGrid />

      <div className="footer">
        <img src={ramcoFooter} style={{ width: "170px" }} />
      </div>
    </div>
  );
}
