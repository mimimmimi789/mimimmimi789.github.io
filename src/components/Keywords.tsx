export default function Keywords({ items, label = "Research keywords" }: { items: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((k) => (
        <li key={k} className="keyword">{k}</li>
      ))}
    </ul>
  );
}
