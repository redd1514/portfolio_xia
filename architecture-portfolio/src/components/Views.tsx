import type { Dispatch, SetStateAction } from 'react';
import type { View } from '../data/portfolio';

export function Render({ view, sizes, eager = false }: { view: View; sizes: string; eager?: boolean }) {
  const widths = view.file === 'vertical-facade' ? [800, 1320] : [800, 1920];
  return <img src={'/images/' + view.file + '-1920.webp'}
    srcSet={'/images/' + view.file + '-800.webp ' + widths[0] + 'w, /images/' + view.file + '-1920.webp ' + widths[1] + 'w'}
    sizes={sizes} alt={view.alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
    fetchPriority={eager ? 'high' : 'auto'} />;
}

export function nextView(index: number, step: number, total: number) {
  return (index + step + total) % total;
}

export function ViewControls({ index, total, change }: { index: number; total: number; change: Dispatch<SetStateAction<number>> }) {
  return <div className="view-controls">
    <span className="view-count">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
    {([-1, 1] as const).map(step => <button key={step} type="button"
      aria-label={step === -1 ? 'Previous view' : 'Next view'}
      onClick={() => change(previous => nextView(previous, step, total))}>
      <span aria-hidden="true" className={step === -1 ? 'chevron prev' : 'chevron'} />
    </button>)}
  </div>;
}
