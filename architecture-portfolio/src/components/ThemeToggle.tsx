import type { MouseEvent } from 'react';
import type { Theme } from '../useTheme';

export function ThemeToggle({ theme, toggle }: { theme: Theme; toggle: (event: MouseEvent<HTMLButtonElement>) => void }) {
  const dark = theme === 'dark';
  return <button type="button" className="theme-toggle" onClick={toggle} aria-pressed={dark}
    aria-label="Dark mode" title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <mask id="theme-moon-cut">
        <rect width="24" height="24" fill="white" />
        <circle className="moon-cut" cx="24" cy="4" r="7" fill="black" />
      </mask>
      <circle className="sun-core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#theme-moon-cut)" />
      <g className="sun-rays" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map(angle =>
          <line key={angle} x1="12" y1="2.2" x2="12" y2="4.2" transform={`rotate(${angle} 12 12)`} />)}
      </g>
    </svg>
  </button>;
}
