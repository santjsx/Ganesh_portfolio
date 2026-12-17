import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProfileSheet } from '@/components/Sheet';

export function AboutPage() {
  useEffect(() => { document.title = 'About — Ganesh Seshagiri'; }, []);
  return (
    <ProfileSheet title="About" label="Profile Summary">
      <p className="intro">
        I build Node.js APIs. In{' '}
        <Link to="/projects/fullstack-ledger">Fullstack Ledger</Link>, I designed the transfer
        logic so retrying a request won’t move money twice.
      </p>
      <dl>
        <div className="fact"><dt>Role</dt><dd>Looking for my first backend role</dd></div>
        <div className="fact"><dt>Focus</dt><dd>Authentication, REST APIs and database design</dd></div>
      </dl>
      <div className="actions">
        <Link to="/projects">Projects <ArrowUpRight /></Link>
        <Link to="/contact">Contact <ArrowUpRight /></Link>
      </div>
    </ProfileSheet>
  );
}
