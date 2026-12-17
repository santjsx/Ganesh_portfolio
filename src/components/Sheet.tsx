import type { ReactNode } from 'react';
import { PROFILE } from '@/data/profile';
import { PortraitButton } from './profile/PortraitButton';
import { Monogram } from './Identity';

type Content = { label: string; children: ReactNode };

export function Sheet({ title, subtitle, mast, children, label }: Content & {
  title: string;
  subtitle: ReactNode;
  mast?: ReactNode;
}) {
  return (
    <>
      <header className="identity print">
        {mast ?? <div className="mast">
          <h1>{title}</h1>
          <Monogram />
        </div>}
        <div className="caption">{subtitle}</div>
      </header>
      <section aria-label={label} className="panel print">
        <div className="ruled">{children}</div>
      </section>
    </>
  );
}

export function ProfileSheet({ title, ...content }: Content & { title: 'About' | 'Contact' }) {
  return (
    <Sheet {...content} title={title}
      mast={
        <div className="profile-mast">
          <div className="profile-type">
            <h1>{title}</h1>
            <p>{PROFILE.name}</p>
          </div>
          <PortraitButton featured />
        </div>
      }
      subtitle={<><span>{PROFILE.role}</span><span className="available">Open to work</span></>}
    />
  );
}

export function WorkSheet({ title, ...content }: Content & { title: 'Projects' | 'Skills' }) {
  return (
    <Sheet {...content} title={title}
      mast={
        <div className="mast work-mast">
          <h1>{title}</h1>
          <svg viewBox="0 0 120 100" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            {title === 'Projects'
              ? Array.from({ length: 8 }, (_, i) =>
                <path key={i} strokeLinejoin="round" transform={`translate(0 ${i * 6})`}
                  d="M60 4 114 29 60 54 6 29Z" />)
              : Array.from({ length: 18 }, (_, i) =>
                <ellipse key={i} cx="60" cy="50" rx="46" ry="20"
                  transform={`rotate(${i * 10} 60 50)`} />)}
          </svg>
        </div>
      }
      subtitle={<><span>{PROFILE.name}</span><span>{PROFILE.role}</span></>}
    />
  );
}
