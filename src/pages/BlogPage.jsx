function stripHtml(value) {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export default function BlogPage({ posts, loading, error }) {
  return (
    <main className="page-shell">
      {error ? <p className="status-error">{error}</p> : null}

      {loading ? (
        <p className="status-info">Cargando posts...</p>
      ) : (
        <section className="blog-list">
          {posts.map((post) => (
            <article className="blog-entry" key={post.id}>
              <h1>{stripHtml(post.title?.rendered || 'Sin título')}</h1>
              <div dangerouslySetInnerHTML={{ __html: post.content?.rendered || post.excerpt?.rendered || '' }} />
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
