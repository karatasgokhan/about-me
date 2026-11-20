/** Technology names as small pills. Renders nothing for an empty list. */
export function Tags({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-signal/10 px-2.5 py-0.5 text-accent">
          {item}
        </li>
      ))}
    </ul>
  );
}
