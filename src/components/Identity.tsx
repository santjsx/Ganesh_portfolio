import { Braces, Folder, Mail, UserRound } from 'lucide-react';

export const destinations = [
  { to: '/about', label: 'About', icon: UserRound },
  { to: '/projects', label: 'Projects', icon: Folder },
  { to: '/skills', label: 'Skills', icon: Braces },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export function Monogram() {
  return (
    <span className="monogram" aria-hidden="true">
      <span className="monogram-face">
        <img src="/favicon.svg" alt="" width={100} height={100} />
      </span>
      <svg className="monogram-ring" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="48" pathLength="1" stroke="currentColor" strokeWidth="3" />
      </svg>
    </span>
  );
}
