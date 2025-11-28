import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import GISPage from "./pages/GISPage.jsx";
import BingoPage from "./pages/BingoPage.jsx";
import FigmaPage from "./pages/FigmaPage.jsx";
import D3Page from "./pages/D3Page.jsx";
import ReactProjectsPage from "./pages/ReactProjectsPage.jsx";
import DCPage from "./pages/DCPage.jsx";

export default function App() {
  console.log("App Loaded"); // Debug

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/gis" element={<GISPage />} />
      <Route path="/bingo" element={<BingoPage />} />
      <Route path="/figma" element={<FigmaPage />} />
      <Route path="/d3" element={<D3Page />} />
      <Route path="/react" element={<ReactProjectsPage />} />
      <Route path="/data-centre" element={<DCPage />} />
    </Routes>
  );
}
