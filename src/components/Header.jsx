import logo from "../assets/ramcologo.jpeg";

export default function Header() {
  return (
    <div className="header-top">
      <img src={logo} alt="Ramco Logo" style={{ width: "80px" }} />
      <div className="neon-name">Mahathi M</div>
    </div>
  );
}
