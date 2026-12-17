import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Eye,
  EyeOff,
  Layers,
  LogOut,
  Mail,
  Plus,
  Trash2,
  UserRound,
  FolderGit2,
  Check,
  ArrowLeft,
  SlidersHorizontal,
  Globe,
} from 'lucide-react';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { initialContent, sections } from '@/data/content';
import { published, schema, type Portfolio, type Snapshot } from '@/data/schema';
import { PhotoEditor } from './PhotoEditor';
import { api, ApiError, message } from './api';

const tabs = [
  { name: 'Profile', icon: UserRound },
  { name: 'Projects', icon: FolderGit2 },
  { name: 'Contacts', icon: Mail },
  { name: 'Stack', icon: Layers },
  { name: 'Sections', icon: SlidersHorizontal },
] as const;
type Tab = (typeof tabs)[number]['name'];
type Project = Portfolio['projects'][number];
type Contact = Portfolio['contacts'][number];
type Profile = Portfolio['profile'];

function Field({
  label,
  value,
  onChange,
  lines,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
  lines?: number;
  placeholder?: string;
}) {
  return (
    <label className="studio-field">
      {label}
      {lines ? (
        <textarea
          rows={lines}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function ListField({
  label,
  items,
  update,
}: {
  label: string;
  items: string[];
  update: (list: string[]) => void;
}) {
  const [raw, setRaw] = useState(() => items.join('\n'));
  return (
    <Field
      label={label + ' · one per line'}
      value={raw}
      lines={Math.min(10, Math.max(3, items.length + 1))}
      onChange={(value) => {
        setRaw(value);
        update(
          value
            .split('\n')
            .map((v) => v.trim())
            .filter(Boolean),
        );
      }}
    />
  );
}

function Visibility({
  shown,
  onChange,
  label,
}: {
  shown: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      className="visibility"
      role="switch"
      aria-checked={shown}
      aria-label={label}
      onClick={onChange}
    >
      <span />
    </button>
  );
}

function Collection<T extends { hidden: boolean }>({
  items,
  setItems,
  kind,
  create,
  title,
  fields,
  identify,
}: {
  items: T[];
  setItems: (next: T[]) => void;
  kind: string;
  create: () => T;
  title: (item: T) => string;
  identify: (item: T) => string;
  fields: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
}) {
  const [open, setOpen] = useState<string | null>(null);
  function move(index: number, direction: number) {
    const next = [...items];
    next.splice(index + direction, 0, ...next.splice(index, 1));
    setItems(next);
  }
  return (
    <div className="studio-collection">
      {items.map((item, index) => {
        const id = identify(item);
        const update = (patch: Partial<T>) =>
          setItems(items.map((row) => (row === item ? { ...row, ...patch } : row)));
        const label = title(item) || 'New ' + kind;
        return (
          <div key={id} className="studio-item">
            <div className="studio-line">
              <button
                className="studio-expand"
                aria-expanded={open === id}
                onClick={() => setOpen(open === id ? null : id)}
              >
                <ChevronDown size={16} />
                <span>{label}</span>
              </button>
              <div className="studio-actions">
                <button
                  disabled={!index}
                  aria-label={'Move ' + label + ' up'}
                  onClick={() => move(index, -1)}
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  disabled={index === items.length - 1}
                  aria-label={'Move ' + label + ' down'}
                  onClick={() => move(index, 1)}
                >
                  <ArrowDown size={16} />
                </button>
                <button
                  aria-label={(item.hidden ? 'Show ' : 'Hide ') + label}
                  title={item.hidden ? 'Hidden' : 'Visible'}
                  onClick={() => update({ ...item, hidden: !item.hidden })}
                >
                  {item.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            {open === id && (
              <div className="studio-fields">
                {fields(item, update)}
                <button
                  className="remove"
                  onClick={() => {
                    if (window.confirm('Remove ' + label + ' from this draft?')) {
                      setItems(items.filter((row) => row !== item));
                      setOpen(null);
                    }
                  }}
                >
                  <Trash2 size={15} />
                  Remove {kind}
                </button>
              </div>
            )}
          </div>
        );
      })}
      <button
        className="secondary"
        onClick={() => {
          const item = create();
          setOpen(identify(item));
          setItems([item, ...items]);
        }}
      >
        <Plus size={17} />
        Add {kind}
      </button>
    </div>
  );
}

function projectFields(p: Project, update: (patch: Partial<Project>) => void) {
  return (
    <>
      <Field label="Project name" value={p.title} onChange={(title) => update({ title })} />
      <Field
        label="Description"
        lines={3}
        value={p.description}
        onChange={(description) => update({ description })}
      />
      <div className="studio-pair">
        <Field
          label="Live demo"
          placeholder="https://"
          value={p.liveUrl}
          onChange={(liveUrl) => update({ liveUrl })}
        />
        <Field
          label="Repository"
          placeholder="https://"
          value={p.repoUrl}
          onChange={(repoUrl) => update({ repoUrl })}
        />
      </div>
      <ListField label="Technologies" items={p.stack} update={(stack) => update({ stack })} />
      <ListField label="Features" items={p.features} update={(features) => update({ features })} />
      <Field
        label="Architecture"
        lines={4}
        value={p.details.architecture}
        onChange={(architecture) => update({ details: { architecture } })}
      />
    </>
  );
}

function contactFields(c: Contact, update: (patch: Partial<Contact>) => void) {
  return (
    <>
      <div className="studio-pair">
        <Field
          label="Label"
          placeholder="GitHub"
          value={c.label}
          onChange={(label) => update({ label })}
        />
        <label className="studio-field">
          Type
          <select
            value={c.kind}
            onChange={(e) => update({ kind: e.target.value as Contact['kind'] })}
          >
            <option value="link">Website</option>
            <option value="email">Email</option>
          </select>
        </label>
      </div>
      <Field
        label={c.kind === 'email' ? 'Email address' : 'URL'}
        value={c.value}
        placeholder={c.kind === 'email' ? 'name@example.com' : 'https://'}
        onChange={(value) => update({ value })}
      />
    </>
  );
}

export default function Editor({ session, onLock }: { session: Snapshot; onLock: () => void }) {
  const [saved, setSaved] = useState(session);
  const [draft, setDraft] = useState(session.content ?? initialContent);
  const [tab, setTab] = useState<Tab>('Profile');
  const [preview, setPreview] = useState<Portfolio | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const dirty = draft !== (saved.content ?? initialContent);
  const { profile, projects, contacts, hidden } = draft;
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  function change(next: Partial<Portfolio>) {
    setDraft({ ...draft, ...next });
    setError('');
    setNotice('');
  }
  const update = (patch: Partial<Profile>) => change({ profile: { ...profile, ...patch } });
  function field(key: Exclude<keyof Profile, 'stack'>, label: string, lines?: number) {
    return (
      <Field
        label={label}
        value={profile[key]}
        lines={lines}
        onChange={(value) => update({ [key]: value })}
      />
    );
  }
  async function run(task: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await task();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) onLock();
      else setError(message(err));
    } finally {
      setBusy(false);
    }
  }
  function submit(showPreview: boolean) {
    const result = schema.safeParse(draft);
    if (!result.success) {
      const issue = result.error.issues[0];
      const path = issue.path
        .map((part) => (typeof part === 'number' ? String(part + 1) : String(part)))
        .join(' / ');
      setError([path, issue.message].filter(Boolean).join(' — '));
      return;
    }
    if (showPreview) {
      setPreview(published(result.data));
      window.scrollTo(0, 0);
      return;
    }
    void run(async () => {
      const { revision } = await api<{ revision: number }>('editor', 'PUT', {
        revision: saved.revision,
        content: result.data,
      });
      setSaved({ revision, content: result.data });
      setDraft(result.data);
      setNotice('Published');
    });
  }
  function discard() {
    if (!confirm('Discard all unpublished changes?')) return;
    setDraft(saved.content ?? initialContent);
    setError('');
    setNotice('');
    setTab('Profile');
  }
  function logout() {
    if (dirty && !confirm('Sign out and discard unpublished changes?')) return;
    void run(async () => {
      await api('session', 'DELETE');
      onLock();
    });
  }
  if (preview)
    return (
      <>
        <button
          className="preview-back"
          onClick={() => {
            setPreview(null);
            window.scrollTo(0, 0);
          }}
        >
          <ArrowLeft size={16} />
          Back to editor
        </button>
        <PortfolioPage content={preview} />
      </>
    );
  return (
    <div className="studio">
      <header className="studio-header">
        <div className="studio-line">
          <div className="studio-brand">
            <span>G</span>Studio
          </div>
          <div className="studio-actions">
            <a href="/" target="_blank" rel="noreferrer" aria-label="Open portfolio">
              <Globe size={17} />
              <span>View site</span>
            </a>
            <button onClick={logout} disabled={busy} aria-label="Sign out">
              <LogOut size={17} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </header>
      <div className="studio-shell">
        <nav aria-label="Editor">
          {tabs.map(({ name, icon: Icon }) => (
            <button
              key={name}
              aria-current={tab === name ? 'page' : undefined}
              onClick={() => {
                setTab(name);
                window.scrollTo(0, 0);
              }}
            >
              <Icon size={17} />
              {name}
            </button>
          ))}
        </nav>
        <main>
          <div className="studio-title">
            <h1>{tab}</h1>
            <div className="studio-actions">
              <button className="secondary" disabled={busy} onClick={() => submit(true)}>
                <Eye size={16} />
                Preview
              </button>
              <button className="primary" disabled={!dirty || busy} onClick={() => submit(false)}>
                {busy ? 'Saving…' : 'Publish'}
              </button>
            </div>
          </div>
          <div className="studio-notice" aria-live="polite">
            {error ? (
              <p role="alert">{error}</p>
            ) : dirty ? (
              <small>Unpublished changes</small>
            ) : (
              <small>
                <Check size={14} />
                {notice || 'Up to date'}
              </small>
            )}
            {dirty && (
              <button disabled={busy} onClick={discard}>
                Discard
              </button>
            )}
          </div>
          <fieldset disabled={busy} className="studio-panel" key={tab + saved.revision}>
            {tab === 'Profile' && (
              <>
                <PhotoEditor profile={profile} onChange={(photo) => update({ photo })} />
                <div className="studio-fields">
                  <div className="studio-pair">
                    {field('name', 'Display name')}
                    {field('role', 'Role')}
                  </div>
                  {field('headline', 'Introduction', 2)}
                  <div className="studio-pair">
                    {field('status', 'Status')}
                    {field('availability', 'Availability')}
                  </div>
                  {field('initials', 'Fallback initials')}
                  <h2>About</h2>
                  {field('about', 'Bio', 4)}
                  {field('targetRole', 'Looking for')}
                  {field('focus', 'Focus')}
                </div>
              </>
            )}
            {tab === 'Projects' && (
              <Collection<Project>
                kind="project"
                items={projects}
                setItems={(items) => change({ projects: items })}
                identify={(p) => p.slug}
                title={(p) => p.title}
                create={() => ({
                  slug: crypto.randomUUID(),
                  title: '',
                  description: '',
                  stack: [],
                  features: [],
                  details: { architecture: '' },
                  repoUrl: '',
                  liveUrl: '',
                  hidden: false,
                })}
                fields={projectFields}
              />
            )}
            {tab === 'Contacts' && (
              <Collection<Contact>
                kind="contact"
                items={contacts}
                setItems={(items) => change({ contacts: items })}
                identify={(c) => c.id}
                title={(c) => c.label}
                create={() => ({
                  id: crypto.randomUUID(),
                  label: '',
                  kind: 'link',
                  value: '',
                  hidden: false,
                })}
                fields={contactFields}
              />
            )}
            {tab === 'Stack' && (
              <ListField
                label="Technologies"
                items={profile.stack}
                update={(stack) => update({ stack })}
              />
            )}
            {tab === 'Sections' &&
              sections.map(({ id, label }) => (
                <div className="studio-line section-toggle" key={id}>
                  <span>{id === 'likes' ? 'Things I like' : label}</span>
                  <Visibility
                    label={label}
                    shown={!hidden.includes(id)}
                    onChange={() =>
                      change({
                        hidden: hidden.includes(id)
                          ? hidden.filter((s) => s !== id)
                          : [...hidden, id],
                      })
                    }
                  />
                </div>
              ))}
          </fieldset>
        </main>
      </div>
    </div>
  );
}
