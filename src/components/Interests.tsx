import { useId, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

function Movies({ replay }: { replay: number }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="slate" x2="0.35" y2="1">
          <stop stopColor="#44464f" />
          <stop offset="1" stopColor="#15161a" />
        </linearGradient>
      </defs>
      <rect x="6" y="25" width="52" height="33" rx="4" fill="url(#slate)" stroke="#83858e" strokeWidth="1.5" />
      <path fill="#f6f6f8" d="M9 26h7l5 8h-7zm14 0h7l5 8h-7zm14 0h7l5 8h-7zm14 0h5v8z" />
      <path fill="#fff" d="M27 40q0-2 2-1l10 6q2 1 0 2l-10 6q-2 1-2-1z" />
      <g key={replay} className="clapper-arm" data-replay={replay > 0}>
        <rect x="6" y="15" width="52" height="10" rx="2" fill="#202126" stroke="#90919a" strokeWidth="1.4" />
        <path fill="#fff" d="M9 24l5-8h7l-5 8zm14 0 5-8h7l-5 8zm14 0 5-8h7l-5 8zm14 0 5-8v8z" />
      </g>
      <circle cx="9" cy="25" r="3.6" fill="#797b84" />
      <circle cx="9" cy="25" r="1.6" fill="#eee" />
    </svg>
  );
}

function Steam({ narrow = false }: { narrow?: boolean }) {
  const id = useId();

  return (
    <g
      className={narrow ? 'food-steam chai-steam' : 'food-steam'}
      transform={narrow ? 'translate(10 0) scale(.74 1)' : undefined}
      fill="none"
      stroke={`url(#${id})`}
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="19" x2="0" y2="-12">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".22" stopColor="currentColor" stopOpacity=".92" />
          <stop offset=".54" stopColor="currentColor" stopOpacity=".78" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path pathLength="1" d="M17 19C22 12 11 10 15 4S20-3 12-9" />
      <path pathLength="1" d="M30 17C24 10 38 7 32 0S26-8 33-13" />
      <path pathLength="1" d="M42 19C38 12 51 10 45 4S41-3 49-9" />
    </g>
  );
}

function Biryani() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="copper">
          <stop stopColor="#8d4127" />
          <stop offset=".16" stopColor="#f59f64" />
          <stop offset=".4" stopColor="#b95d34" />
          <stop offset=".72" stopColor="#71321e" />
          <stop offset="1" stopColor="#c37651" />
        </linearGradient>
        <radialGradient id="roast" cx=".35" cy=".24" r=".82">
          <stop stopColor="#ffa73d" />
          <stop offset=".46" stopColor="#cb5412" />
          <stop offset="1" stopColor="#67200c" />
        </radialGradient>
      </defs>
      <path fill="url(#copper)" d="M6 30C-3 54 13 59 32 59S67 53 58 30Z" />
      <path d="M5 40C12 51 52 51 59 40M6 46C15 56 49 56 58 46" fill="none" stroke="#59200f" opacity=".66" />
      <path d="M6 41Q12 47 26 48M7 47Q14 53 28 54" fill="none" stroke="#ffd197" />
      <ellipse cx="32" cy="30" rx="30" ry="11" fill="#5c2315" stroke="url(#copper)" strokeWidth="3" />
      <path fill="#ffb731" d="M5 31Q7 24 14 22Q15 17 21 18Q26 12 32 17Q39 13 44 20Q55 20 59 31C54 42 11 42 5 31" />
      <g fill="none" strokeLinecap="round" strokeWidth="2.5">
        <path stroke="#fff2bf" d="M8 30l4-2m1-4 3-2m2 5 4-2m3-7 3 1m3 4 3-2m2 5 4-1m6-2 3 1m4 4 3 2M15 33l4 1m5 1 3-3m3 5 4-1m5 0 4-2m6 0 3-2" />
        <path stroke="#e87c10" d="M11 31l4 1m3-11 4 1m7 7 3-2m4 6 3-2m12-6 3 1" />
      </g>
      <g fill="url(#roast)" stroke="#84330e" strokeWidth=".8">
        <path d="M10 32l8-6C21 15 37 17 35 26Q34 33 22 31L13 35Z" />
        <path d="M43 21Q49 19 55 10Q60 7 61 14L51 24C54 36 35 39 36 29Q36 23 43 21" />
      </g>
      <path stroke="#ffcb72" strokeWidth="2" strokeLinecap="round" fill="none" d="M22 24q3-4 8-2m10 5 4-3" />
      <path fill="#699329" d="M31 21q-8-1-9-8 8 0 9 8-1-7 7-9 0 7-7 9m13 1q-7 0-8-6 7 0 8 6" />
      <path d="M3 30C5 44 59 44 61 30" fill="none" stroke="url(#copper)" strokeWidth="3" />
      <path d="M4 30Q7 38 28 39" fill="none" stroke="#ffcd99" strokeWidth="1.5" />
      <Steam />
    </svg>
  );
}

function Chai() {
  return (
    <svg viewBox="4 0 56 64" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="tea">
          <stop stopColor="#925220" />
          <stop offset=".24" stopColor="#e6a458" />
          <stop offset=".68" stopColor="#bc712c" />
          <stop offset="1" stopColor="#8f481b" />
        </linearGradient>
        <linearGradient id="glass">
          <stop stopColor="#99918a" />
          <stop offset=".22" stopColor="#fff9e8" />
          <stop offset=".55" stopColor="#afa59a" />
          <stop offset=".86" stopColor="#fff" />
          <stop offset="1" stopColor="#928e88" />
        </linearGradient>
      </defs>
      <path d="M12 14Q32 8 52 14L45 57C44 63 20 63 19 57Z" fill="#cfd8dd" fillOpacity=".36" stroke="url(#glass)" strokeWidth="2" />
      <path fill="url(#tea)" d="M13.8 20H50L44 56Q32 61 20 56Z" />
      <path fill="#71360d" opacity=".42" d="M18 26l5 30-2-30zm8 1 2 30 1-30zm10 0-1 30 4-30zm8-1-4 30 7-31z" />
      <path stroke="#fff4c8" opacity=".55" d="M16 25l5 29m3-27 2 29m18-29-4 29" strokeWidth="1.6" />
      <path fill="#eda955" d="M14 19h36l-1 5q-17 6-34 0z" />
      <ellipse cx="32" cy="20" rx="18" ry="4.3" fill="#ffdda1" />
      <ellipse cx="33" cy="19.6" rx="13" ry="2.3" fill="#c97b32" />
      <path stroke="#fff1ce" strokeWidth="2" strokeLinecap="round" d="M18 21l4 1m3 1h.5m14-1h2m2-1h1" />
      <ellipse cx="32" cy="14" rx="20" ry="3.3" fill="none" stroke="url(#glass)" strokeWidth="1.8" />
      <path d="M20 58q12 5 24 0" stroke="url(#glass)" strokeWidth="2.5" fill="none" />
      <Steam narrow />
    </svg>
  );
}

export function Interests({ onClap }: { onClap: () => void }) {
  const { ref, revealProps } = useReveal<HTMLUListElement>(false);
  const [replay, setReplay] = useState(0);
  return (
    <ul ref={ref} {...revealProps} className="interests">
      <li>
        <button
          type="button"
          className="movie-replay"
          aria-label="Movies & web series, replay clapperboard"
          onClick={() => { onClap(); setReplay((count) => count + 1); }}
        >
          <Movies replay={replay} />
          Movies &amp; web series
        </button>
      </li>
      <li><Biryani />Biryani</li>
      <li><Chai />Chai</li>
    </ul>
  );
}
