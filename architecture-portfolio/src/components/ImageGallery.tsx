import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import type { View } from '../data/portfolio';
import { nextView, Render, ViewControls } from './Views';

type Props = {
  views: View[];
  variant: 'hero' | 'sheet';
  index: number;
  change: Dispatch<SetStateAction<number>>;
};

export function ImageGallery({ views, variant, index, change }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState({ current: 0, previous: 0 });
  const [failed, setFailed] = useState(false);
  const hero = variant === 'hero';

  useEffect(() => {
    let active = true;
    const image = frame.current!.querySelector<HTMLImageElement>('[data-view="' + index + '"] img')!;
    async function prepare() {
      try {
        await image.decode();
      } catch {
        if (!image.naturalWidth) {
          if (active) setFailed(true);
          return;
        }
      }
      if (!active) return;
      setFailed(false);
      setDisplay(last => last.current === index ? last : { current: index, previous: last.current });
    }
    void prepare();
    return () => { active = false; };
  }, [index]);

  const frames = <div className="gallery-frames" ref={frame}>
    {views.map((view, i) => {
      if (i !== index && i !== display.current && i !== display.previous) return null;
      return <div key={view.file} data-view={i} aria-hidden={i !== display.current} className={i === display.current ? 'shown' : ''}>
        <Render view={view} eager={hero && i === 0} sizes={hero ? '(max-width: 759px) 100vw, 60vw' : '(max-width: 800px) 94vw, 800px'} />
      </div>;
    })}
  </div>;

  return <figure className={hero ? 'hero-figure' : 'sheet-view'}
    onKeyDown={hero ? event => {
      if (event.altKey || event.metaKey || event.ctrlKey || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
      event.preventDefault();
      change(previous => nextView(previous, event.key === 'ArrowRight' ? 1 : -1, views.length));
    } : undefined}>
    {hero ? <div className="hero-window" data-parallax><div className="image-layer">{frames}</div></div> : frames}
    <figcaption><span className="caption-text">{hero && <span className="caption-line" />}
      <span aria-live="polite">{failed ? 'View unavailable' : views[display.current].label}</span></span>
      {views.length > 1 && <ViewControls index={display.current} total={views.length} change={change} />}
    </figcaption>
  </figure>;
}
