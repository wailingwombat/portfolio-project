'use client'
import { useEffect, useRef, useState } from 'react';

const RETRIES = 6;

// Browsers don't ask again for a picture that failed, so one dropped connection would leave a hole in the page
function Picture(props) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  const picture = useRef(null);

  // It may have failed before this code was running
  useEffect(() => {
    const { complete, naturalWidth, currentSrc } = picture.current;
    if (complete && currentSrc && !naturalWidth) setFailed(true);
  }, []);

  useEffect(() => {
    if (!failed || attempt >= RETRIES) return;
    const timer = setTimeout(() => {
      setFailed(false);
      setAttempt(attempt + 1);
    }, 1000 * 2 ** attempt);
    return () => clearTimeout(timer);
  }, [failed, attempt]);

  return <img key={attempt} ref={picture} loading="lazy" onError={() => setFailed(true)} {...props} />;
}

// Two pictures of the same view, with a divider to drag between them
export default function CompareSlider({ before, after, beforeLabel, afterLabel, alt }) {
  const [position, setPosition] = useState(50);
  const label = 'absolute bottom-3 bg-black/70 text-white text-sm px-3 py-1 rounded pointer-events-none';

  return (
    <div className="not-prose relative w-full aspect-[8/5] overflow-hidden rounded-lg focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#C2415B]">
      <Picture src={after} alt={`${alt} ${afterLabel}`} className="absolute inset-0 !m-0 w-full h-full object-cover" />
      <Picture
        src={before}
        alt={`${alt} ${beforeLabel}`}
        className="absolute inset-0 !m-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <span className={`${label} left-3`}>{beforeLabel}</span>
      <span className={`${label} right-3`}>{afterLabel}</span>
      <div className="absolute inset-y-0 w-0.5 bg-white pointer-events-none" style={{ left: `${position}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#333] flex items-center justify-center shadow">
          <i className="fas fa-arrows-left-right text-sm" aria-hidden="true"></i>
        </div>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        step="0.5"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}: ${alt}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        style={{ touchAction: 'pan-y' }}
      />
    </div>
  );
}
