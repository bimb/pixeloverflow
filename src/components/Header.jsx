export default function Header() {
  const handleNavigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={(event) => { event.preventDefault(); handleNavigate('/'); }}>Pixeloverflow</a>
      <nav className="site-nav" aria-label="Navegación principal">
        <a href="/" onClick={(event) => { event.preventDefault(); handleNavigate('/'); }}>Inicio</a>
        <a href="/about" onClick={(event) => { event.preventDefault(); handleNavigate('/about'); }}>About</a>
        <a href="/blog" onClick={(event) => { event.preventDefault(); handleNavigate('/blog'); }}>Blog</a>
      </nav>
    </header>
  );
}
