import { useEffect, useRef, useState } from 'react';
import type { Study } from '../data/portfolio';
import { nextView } from './Views';
import { ImageGallery } from './ImageGallery';

export function StudyDialog({ study, dismiss }: { study: Study; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const element = dialog.current!;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);


  return <dialog ref={dialog} aria-labelledby="study-title"
    onKeyDown={event => {
      if (study.views.length < 2 || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      setIndex(previous => nextView(previous, step, study.views.length));
    }}
    onCancel={e => { e.preventDefault(); dismiss(); }}
    onClick={e => { if (e.target === dialog.current) dismiss(); }}>
    <article className="study-sheet">
      <div className="sheet-toolbar"><span className="eyebrow">{study.category}{study.year && ' · ' + study.year}</span>
        <button type="button" onClick={dismiss}>Close <span aria-hidden="true">×</span></button>
      </div>
      <h2 id="study-title">{study.title}</h2>
      <ImageGallery views={study.views} variant="sheet" index={index} change={setIndex} />
      <p>{study.description}</p>
      {study.board && <a className="inline-link" href={study.board} target="_blank" rel="noreferrer">Open exhibit board (PDF)</a>}
      {study.board && <small className="board-credit">CADD B / ARCH 3C · Ar. Angelo G. Cortez, UAP</small>}
    </article>
  </dialog>;
}
