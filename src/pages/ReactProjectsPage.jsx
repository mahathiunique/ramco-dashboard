import Header from "../components/Header";
import ramcoFooter from "../assets/ramcofooter.png";
import { useState } from "react";

export default function ReactProjectsPage() {
  const [popup, setPopup] = useState(null);

  const projects = [
    { title: "React charts login", github: "https://github.com/mahathiunique/login-charts-logout---ramco.git", vercel: "login-charts-logout-ramco.vercel.app" },
    { title: "React file uploader", github: "https://github.com/mahathiunique/file-uploader-ramco.git", vercel: "file-uploader-ramco.vercel.app" },
    { title: "React todo color", github: "https://github.com/mahathiunique/internship-todo-color.git", vercel: "internship-todo-color.vercel.app" },
    { title: "React shopping cart", github: "https://github.com/mahathiunique/internship-task-cart.react.git", vercel: "internship-task-cart-react.vercel.app" },
  ];

  return (
    <div className="dashboard-container">
      <Header />

      <h1 className="page-title">REACT PROJECTS</h1>

      <div className="react-grid">
        {projects.map((p, idx) => (
          <div key={idx} className="react-card" onClick={() => setPopup(p)}>
            {p.title}
          </div>
        ))}
      </div>

      {popup && (
        <div className="popup-bg" onClick={() => setPopup(null)}>
          <div className="popup-box">
            <h2>{popup.title}</h2>
            <p><a href={popup.github}>GitHub</a></p>
            <p><a href={popup.vercel}>Vercel</a></p>
          </div>
        </div>
      )}

      <div className="footer">
        <img src={ramcoFooter} width="180" />
      </div>
    </div>
  );
}
