import type { SVGProps } from 'react';
import { Server } from 'lucide-react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function GitHubLogo({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function ExpressLogo({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z" />
    </svg>
  );
}

const TECH_MARK_FILE: Record<string, string> = {
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'Node.js': 'nodejs',
  Express: 'express',
  PostgreSQL: 'postgresql',
  MongoDB: 'mongodb',
  JWT: 'jwt',
  'Authentication & Authorization (JWT)': 'jwt',
  Zod: 'zod',
  'Next.js': 'nextjs',
  GitHub: 'github',
  Gmail: 'gmail',
  LinkedIn: 'linkedin',
};

export function TechLogoImg({
  name,
  size = 15,
}: {
  name: string;
  size?: number;
}) {
  if (name === 'Backend Development') {
    return (
      <Server
        size={size}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0"
      />
    );
  }

  const file = TECH_MARK_FILE[name];
  if (!file) return null;

  if (file === 'express' || file === 'github') {
    const Logo = file === 'express' ? ExpressLogo : GitHubLogo;
    return <Logo size={size} className="shrink-0" />;
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}marks/${file}.svg`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="thesvg-mark"
      data-mark={file}
      draggable={false}
    />
  );
}
