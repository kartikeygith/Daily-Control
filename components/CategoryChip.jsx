export default function CategoryChip({ cat, label }) {
  return <span className={`chip chip-${cat}`}>{label}</span>;
}
