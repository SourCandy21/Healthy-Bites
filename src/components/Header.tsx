import { useState, useRef, useEffect } from "react";
import "./Header.css";

interface HeaderProps {
  onNavigate: (page: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  // Acessibilidade: foco no primeiro item quando abrir
  useEffect(() => {
    if (menuOpen && firstLinkRef.current) {
      firstLinkRef.current.focus();
    }
  }, [menuOpen]);

  return (
    <header className="header" role="banner">
      {/* LOGO */}
      <div
        className="logo-container"
        onClick={() => onNavigate("home")}
        role="button"
        aria-label="Ir para a página inicial"
        tabIndex={0}
      >
        <img src="/logo.jpg" alt="Logo Healthy Bites" className="logo-img" />
        <span className="logo-text">Healthy Bites</span> {/* CORRIGIDO */}
      </div>

      {/* BOTÃO HAMBURGER */}
      <button
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={toggleMenu}
        aria-label="Abrir menu de navegação"
        aria-expanded={menuOpen}
        aria-controls="menu-mobile"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* MENU */}
      <nav
        id="menu-mobile"
        className={`nav ${menuOpen ? "show" : ""}`}
        role="navigation"
      >
        <a
          ref={firstLinkRef}
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => {
            onNavigate("home");
            setMenuOpen(false);
          }}
        >
          Home
        </a>

        <a
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => {
            onNavigate("receitas");
            setMenuOpen(false);
          }}
        >
          Receitas
        </a>

        <a
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => {
            onNavigate("sobre");
            setMenuOpen(false);
          }}
        >
          Sobre Nós
        </a>

        <a
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => {
            onNavigate("nutri");
            setMenuOpen(false);
          }}
        >
          Nutricionistas
        </a>

        <footer className="mobile-footer">
          © 2025 Healthy Bites. Todos os direitos reservados.
        </footer>
      </nav>
    </header>
  );
}
