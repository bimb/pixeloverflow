import { useEffect, useState } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import Designer from "./pages/Designer";

const DEFAULT_SITE = 'https://pixeloverflow.net';
const SAMPLE_POSTS = [
  {
    id: 1,
    title: { rendered: 'Diseño moderno con React y WordPress' },
    excerpt: { rendered: 'Una experiencia ágil y escalable para publicar contenido con el poder del headless CMS.' },
  },
  {
    id: 2,
    title: { rendered: 'Headless CMS para productos digitales' },
    excerpt: { rendered: 'Separa el front-end del contenido y entrega interfaces rápidas y personalizadas.' },
  },
  {
    id: 3,
    title: { rendered: 'Mejora la velocidad de tu sitio' },
    excerpt: { rendered: 'React ofrece una interfaz rápida mientras WordPress gestiona tu contenido editorial.' },
  },
];

function normalizeSiteUrl(rawValue) {
  const value = rawValue.trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

export default function App() {
  const [siteUrl, setSiteUrl] = useState(DEFAULT_SITE);
  const [posts, setPosts] = useState(SAMPLE_POSTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    void loadPosts(DEFAULT_SITE);
  }, []);

  async function loadPosts(value = siteUrl) {
    const normalized = normalizeSiteUrl(value);
    setLoading(true);
    setError('');

    if (!normalized) {
      setPosts(SAMPLE_POSTS);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${normalized}/wp-json/wp/v2/posts?per_page=6`);
      if (!response.ok) {
        throw new Error('No se pudo conectar con la API de WordPress');
      }

      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        setPosts(SAMPLE_POSTS);
        setError('El sitio no devolvió posts. Se muestran ejemplos locales.');
      } else {
        setPosts(data);
      }
    } catch (err) {
      setError(err.message || 'Error al cargar los posts.');
      setPosts(SAMPLE_POSTS);
    } finally {
      setLoading(false);
    }
  }

  const renderPage = () => {
    if (currentPath.startsWith('/blog')) {
      return <BlogPage posts={posts} loading={loading} error={error} />;
    }

    if (currentPath.startsWith('/about')) {
      return <AboutPage />;
    }

    if (currentPath.startsWith("/designer")) {
      return <Designer />;
    }

    return <HomePage posts={posts} />;
  };

  return (
    <>
      <Header />
      {renderPage()}
    </>
  );
}
