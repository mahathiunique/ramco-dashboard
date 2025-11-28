import Header from "../components/Header";

export default function GISPage() {
  return (
    <div className="dashboard-container">
      <Header />
      <h1>GIS PROJECT</h1>
      <div className="card" style={{ marginTop: "20px" }}>
        <p>GitHub Link</p>
        <p>Vercel Link</p>
      </div>
    </div>
  );
}
