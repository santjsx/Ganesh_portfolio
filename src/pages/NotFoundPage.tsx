import { Sheet } from '@/components/Sheet';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function NotFoundPage() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Page Not Found — Ganesh Seshagiri';
  }, []);

  return (
    <Sheet title="Page not found." subtitle="HTTP 404" label="Page not found">
      <p className="block-row">No page exists at {location.pathname}.</p>
      <div className="actions">
        <Link to="/">Return Home</Link>
        <Link to="/projects">Projects</Link>
      </div>
    </Sheet>
  );
}
