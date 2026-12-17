import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { destinations } from '@/components/Identity';
import { PROFILE } from '@/data/profile';

function Wordmark() {
  return (
    <h1 aria-label={PROFILE.name}>
      <span className="lettering" aria-hidden="true">
        <svg viewBox="0 0 424 80" fill="currentColor">
          <path d="M77 35H39V50H58C52 70 19 66 19 40C19 16 46 10 56 27H76C66 -14 0 -7 0 40C0 87 57 91 77 60Z" />
          <path fillRule="evenodd" d="M71 78L98 2H122L149 78H129L124 63H95L90 78ZM100 47H119L110 19Z"/>
          <path d="M150 78V2H169L199 48V2H217V78H198L168 32V78Z"/>
          <path d="M222 2H282V18H251C237 18 237 32 251 32H279V48H251C237 48 237 62 251 62H282V78H222Z"/>
          <path d="M351 26H332C331 13 306 13 306 23C306 35 352 27 352 54C352 89 285 88 285 52H304C305 68 332 66 332 56C332 44 286 52 286 24C286 -8 349 -8 351 26Z"/>
          <path d="M356 2H375V31H405V2H424V78H405V48H375V78H356Z"/>
        </svg>
      </span>
      <span className="surname" aria-hidden="true">
        {PROFILE.name.split(' ')[1].split('').map((letter,i) => <span key={i}>{letter}</span>)}
      </span>
    </h1>
  );
}

export function HomePage() {
  useEffect(() => { document.title = PROFILE.name + ' — ' + PROFILE.role; }, []);
  return (
    <>
      <section className="identity print" aria-label="Introduction">
        <Wordmark />
        <div className="caption">
          <span>{PROFILE.role}</span>
          <span className="available">Open to work</span>
        </div>
      </section>
      <nav className="index print" aria-label="Primary">
        {destinations.map(({to,label,icon: Icon}) => (
          <Link key={to} to={to}>
            <Icon size={19} strokeWidth={1.65} aria-hidden="true" />
            <span>{label}</span>
            <ArrowUpRight size={21} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </>
  );
}
