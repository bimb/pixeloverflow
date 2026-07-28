import { useState } from 'react';
import MenuIcon from "./menu/MenuIcon";
import { MenuProvider } from "./menu/MenuContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    setIsMenuOpen(false);
  };

  return (
    <header className="site-header">
      <button
        className="menu-toggle"
        type="button"
        aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
      <MenuProvider>
        <MenuIcon open={isMenuOpen} />
      </MenuProvider>
      </button>
      <nav id="main-navigation" className={`site-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
        <a href="/" onClick={(event) => { event.preventDefault(); handleNavigate('/'); }}>Inicio</a>
        <a href="/about" onClick={(event) => { event.preventDefault(); handleNavigate('/about'); }}>About</a>
        <a href="/blog" onClick={(event) => { event.preventDefault(); handleNavigate('/blog'); }}>Blog</a>
      </nav>
    </header>
  );
}
