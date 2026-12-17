import { PROFILE } from './profile';
import { PROJECTS } from './projects';
import { LINKS } from './links';
import type { Portfolio } from './schema';

export const sections = [
  { id: 'profile', label: 'Profile' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'likes', label: 'Likes' },
  { id: 'contact', label: 'Contact' },
] as const;

export const initialContent: Portfolio = {
  profile: { ...PROFILE, status: 'Open to work', stack: [...PROFILE.stack], photo: '' },
  projects: PROJECTS.map((p) => ({
    ...p,
    features: [...p.features],
    stack: [...p.stack],
    hidden: false,
  })),
  contacts: [
    { id: 'email', label: 'Email', kind: 'email', value: LINKS.email, hidden: false },
    { id: 'github', label: 'GitHub', kind: 'link', value: LINKS.github, hidden: false },
    { id: 'linkedin', label: 'LinkedIn', kind: 'link', value: LINKS.linkedin, hidden: false },
  ],
  hidden: [],
};
