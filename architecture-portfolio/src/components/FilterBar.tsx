import { useLayoutEffect, useRef } from 'react';

type Props<T extends string> = { items: readonly T[]; value: T; change: (item: T) => void };

/** Filter buttons with an indicator pill that glides to the active option. */
export function FilterBar<T extends string>({ items, value, change }: Props<T>) {
  const group = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = group.current!;
    const place = () => {
      const active = element.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!active) return;
      element.style.setProperty('--pill-x', active.offsetLeft + 'px');
      element.style.setProperty('--pill-y', active.offsetTop + 'px');
      element.style.setProperty('--pill-w', active.offsetWidth + 'px');
      element.style.setProperty('--pill-h', active.offsetHeight + 'px');
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(element);
    document.fonts.ready.then(place);
    return () => observer.disconnect();
  }, [value]);

  return <div className="filters" role="group" aria-label="Filter selected work" ref={group}>
    <span className="filter-pill" aria-hidden="true" />
    {items.map(item => <button type="button" key={item} aria-pressed={value === item} onClick={() => change(item)}>{item}</button>)}
  </div>;
}
