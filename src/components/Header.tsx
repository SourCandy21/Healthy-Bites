import { useState } from "react";
import "./Header.css";

interface HeaderProps {
  onNavigate: (page: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header">
      {/* LOGO */}
      <div className="logo-container" onClick={() => onNavigate("home")}>
        <img
          src="/logo.jpg"
          alt="Logo Healthyn Bites"
          className="logo-img"
        />
        <span className="logo-text">Healthyn Bites</span>
      </div>

      {/* HAMBURGER */}
      <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* MENU */}
      <nav className={`nav ${menuOpen ? "show" : ""}`}>
        <a onClick={() => { onNavigate("home"); setMenuOpen(false); }}>Home</a>
        <a onClick={() => { onNavigate("receitas"); setMenuOpen(false); }}>Receitas</a>
        <a onClick={() => { onNavigate("sobre"); setMenuOpen(false); }}>Sobre Nós</a>
        <a onClick={() => { onNavigate("nutri"); setMenuOpen(false); }}>Nutricionistas</a>
      </nav>
    </header>
  );
}
