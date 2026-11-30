import { useEffect, useRef, useState } from 'react';

const preference = 'portfolio.hoverSound';
const controls = 'button:enabled, .primary-button, .dock a';

function playTick(audio: AudioContext) {
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  const start = audio.currentTime;
  tone.type = 'triangle';
  tone.frequency.setValueAtTime(1260, start);
  tone.frequency.exponentialRampToValueAtTime(720, start + .045);
  volume.gain.setValueAtTime(.0001, start);
  volume.gain.exponentialRampToValueAtTime(.075, start + .004);
  volume.gain.exponentialRampToValueAtTime(.0001, start + .055);
  tone.connect(volume).connect(audio.destination);
  tone.onended = () => { tone.disconnect(); volume.disconnect(); };
  tone.start(start);
  tone.stop(start + .06);
}

export function HoverSound() {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(preference) !== 'off'; }
    catch { return true; }
  });
  const context = useRef<AudioContext | null>(null);

  function getAudio() {
    if (!window.AudioContext) return null;
    try { return context.current ??= new AudioContext({ latencyHint: 'interactive' }); }
    catch { return null; }
  }

  function unlock() {
    const audio = getAudio();
    if (audio?.state === 'suspended') void audio.resume().catch(() => {});
  }

  useEffect(() => {
    if (!enabled) return;
    const hover = window.matchMedia('(any-hover: hover)');
    let lastTick = -Infinity;
    const activate = () => { if (hover.matches) unlock(); };
    const onHover = (event: PointerEvent) => {
      if (!hover.matches || event.pointerType === 'touch' || event.buttons || document.hidden) return;
      const control = event.target instanceof Element ? event.target.closest(controls) : null;
      if (!control || control.closest('[inert], [aria-disabled="true"]')) return;
      if (event.relatedTarget instanceof Node && control.contains(event.relatedTarget)) return;
      const audio = getAudio();
      // Discard hovers while the browser is waiting for its first user gesture.
      if (audio?.state !== 'running' || audio.currentTime - lastTick < .065) return;
      lastTick = audio.currentTime;
      playTick(audio);
    };
    document.addEventListener('pointerover', onHover, { passive: true });
    document.addEventListener('click', activate, true);
    document.addEventListener('keydown', activate, true);
    return () => {
      document.removeEventListener('pointerover', onHover);
      document.removeEventListener('click', activate, true);
      document.removeEventListener('keydown', activate, true);
      const audio = context.current;
      context.current = null;
      if (audio && audio.state !== 'closed') void audio.close().catch(() => {});
    };
  }, [enabled]);

  function toggle() {
    if (!enabled) unlock();
    setEnabled(!enabled);
    try { localStorage.setItem(preference, enabled ? 'off' : 'on'); } catch { /* Session-only preference. */ }
  }

  return <button type="button" className="sound-toggle" onClick={toggle}
    aria-label="Button hover sounds" aria-pressed={enabled} title={enabled ? 'Mute hover sounds' : 'Enable hover sounds'}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9h4l5-4v14l-5-4H4z" />
      {enabled ? <path d="M16 9a5 5 0 0 1 0 6m2.5-9a9 9 0 0 1 0 12" /> : <path d="m16.5 9.5 4 5m0-5-4 5" />}
    </svg>
  </button>;
}
