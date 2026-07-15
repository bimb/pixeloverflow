export default function PixelCell({ active, onToggle }) {
  return (
    <button
      className={`pixel-cell ${active ? "active" : ""}`}
      onClick={onToggle}
    />
  );
}