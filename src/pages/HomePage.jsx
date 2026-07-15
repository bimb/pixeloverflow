import Hero from "../components/home/Hero";

function stripHtml(value) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function HomePage() {
  return (
    <main className="page-shell">
      <Hero />
    </main>
  );
}