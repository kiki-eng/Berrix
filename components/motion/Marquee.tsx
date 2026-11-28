/** Continuously scrolling strip of items. Pauses on hover and stops for reduced-motion users. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 whitespace-nowrap text-sm font-medium text-foreground/70">
          {item}
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative flex overflow-hidden">
      <div className="flex animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
